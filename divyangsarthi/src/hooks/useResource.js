import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

// Runs loader(force, signal) whenever deps change and returns { status, data, error, retry }.
// - force: true after retry(), so cached fetchers can skip their cache
// - signal: aborted when deps change or the component unmounts (pass it to fetch/axios to cancel the request)
// Responses for an older deps/attempt are ignored, so a slow earlier request can never overwrite a newer one.
export function useResource(loader, deps = []) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null) // { key, data, error }
  const forceRef = useRef(false)
  const key = JSON.stringify([...deps, attempt])

  useEffect(() => {
    const controller = new AbortController()
    const force = forceRef.current
    forceRef.current = false
    loader(force, controller.signal)
      .then((data) => { if (!controller.signal.aborted) setResult({ key, data, error: '' }) })
      .catch((error) => { if (!controller.signal.aborted) setResult({ key, data: null, error: error.message || 'Request failed' }) })
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const retry = useCallback(() => {
    forceRef.current = true
    setAttempt((n) => n + 1)
  }, [])

  const current = result?.key === key ? result : null // ignore stale responses

  return useMemo(() => {
    if (!current) return { status: 'loading', data: null, error: '', retry }
    if (current.error) return { status: 'error', data: null, error: current.error, retry }
    return { status: 'success', data: current.data, error: '', retry }
  }, [current, retry])
}
