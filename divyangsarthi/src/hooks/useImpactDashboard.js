import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchDemographics, fetchPublicStateSummary, fetchPublicSummary } from '../api'
import { normalizeDemographics, normalizeStates, normalizeSummary } from '../impact/normalize'

// force: true -> every load and Refresh hits the network (and refreshes the shared cache the landing page uses).
// These two are shared cached requests, so they take no abort signal; leaving the page just ignores their result.
const SECTIONS = {
  summary: [() => fetchPublicSummary({ force: true }), normalizeSummary],
  states: [() => fetchPublicStateSummary({ force: true }), normalizeStates],
  demographics: [fetchDemographics, normalizeDemographics],
}
const NAMES = Object.keys(SECTIONS)
const initial = { status: 'loading', data: null, error: '', refreshing: false }

export function useImpactDashboard() {
  const [sections, setSections] = useState(() => Object.fromEntries(NAMES.map((n) => [n, initial])))
  const [lastUpdated, setLastUpdated] = useState(null)
  const inFlight = useRef(new Set()) // sections with a request currently running
  const abortRef = useRef(null)

  const set = useCallback((name, patch) => setSections((prev) => ({ ...prev, [name]: { ...prev[name], ...patch } })), [])

  const fetchSections = useCallback((names) => {
    const { signal } = abortRef.current
    names.forEach((n) => inFlight.current.add(n))

    // Independent promises: each one updates its own section as soon as it settles
    const requests = names.map((name) => {
      const [fetcher, normalize] = SECTIONS[name]
      return fetcher({ signal })
        .then((raw) => {
          if (signal.aborted) return false // page left (or StrictMode re-ran the effect): ignore
          set(name, { status: 'success', data: normalize(raw), error: '', refreshing: false })
          return true
        })
        .catch((error) => {
          if (!signal.aborted) set(name, { status: 'error', data: null, error: error.message || 'Request failed', refreshing: false })
          return false
        })
        .finally(() => inFlight.current.delete(name))
    })

    Promise.allSettled(requests).then((results) => {
      if (!signal.aborted && results.some((r) => r.status === 'fulfilled' && r.value)) setLastUpdated(new Date())
    })
  }, [set])

  useEffect(() => {
    const controller = new AbortController()
    const pending = inFlight.current // same Set for the hook's lifetime; copied so the cleanup doesn't read the ref
    abortRef.current = controller
    fetchSections(NAMES)
    return () => { controller.abort(); pending.clear() }
  }, [fetchSections])

  // refresh() = all three, refresh(['states']) = one section. Sections already loading are skipped,
  // so a second click can never start a duplicate request.
  const refresh = useCallback((names = NAMES) => {
    const todo = names.filter((n) => !inFlight.current.has(n))
    if (!todo.length) return
    setSections((prev) => ({
      ...prev,
      ...Object.fromEntries(todo.map((n) => [n, { ...prev[n], status: prev[n].data ? prev[n].status : 'loading', refreshing: true }])),
    }))
    fetchSections(todo)
  }, [fetchSections])

  const busy = NAMES.some((n) => sections[n].status === 'loading' || sections[n].refreshing)
  return { sections, lastUpdated, busy, refresh }
}