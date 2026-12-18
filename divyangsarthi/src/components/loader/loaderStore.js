// Shared state for the full-screen <Loading /> overlay (same behaviour as the live site).
// Any number of parts of the app can call beginLoading()/endLoading(); the overlay stays up while at least
// one load is running, creeps towards 95%, then jumps to 100% and fades out.
// Several overlays may be mounted: only the first one registered (the "owner") draws, so they never stack.

const TICK_MS = 160 // how often the progress moves
const END_DELAY_MS = 200 // wait this long after the last load ends (a new load may start right away)
const HIDE_DELAY_MS = 400 // how long 100% stays on screen before the overlay disappears

let state = { visible: false, loading: false, progress: 0, owner: null }
let running = 0
let ticker
let endTimer
let hideTimer
const owners = []
const listeners = new Set()

const update = (patch) => {
  state = { ...state, ...patch }
  listeners.forEach((listener) => listener())
}

export const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export const getSnapshot = () => state

// Fast at first, slower as it nears 95%; never reaches 100% on its own
const nextProgress = (progress) => Math.min(95, progress + Math.max(1, Math.ceil((95 - progress) * 0.08)))

export function registerInstance(token) {
  owners.push(token)
  if (state.owner !== owners[0]) update({ owner: owners[0] })
  return () => {
    owners.splice(owners.indexOf(token), 1)
    const owner = owners[0] ?? null
    if (state.owner !== owner) update({ owner })
  }
}

export function beginLoading() {
  running += 1
  clearTimeout(endTimer)
  clearTimeout(hideTimer)
  if (state.loading) return
  update({ visible: true, loading: true, progress: 0 })
  ticker = setInterval(() => update({ progress: nextProgress(state.progress) }), TICK_MS)
}

export function endLoading() {
  running = Math.max(0, running - 1)
  if (running > 0) return
  clearTimeout(endTimer)
  endTimer = setTimeout(() => {
    clearInterval(ticker)
    update({ loading: false }) // shows 100%
    hideTimer = setTimeout(() => update({ visible: false }), HIDE_DELAY_MS)
  }, END_DELAY_MS)
}
