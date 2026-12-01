import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

export function useResource(loader, deps = []) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null) // { key, data, error }
  const forceRef = useRef(false)
  const key = JSON.stringify([...deps, attempt])

  useEffect(() => {
    let cancelled = false
    const force = forceRef.current
    forceRef.current = false
    loader(force)
      .then((data) => { if (!cancelled) setResult({ key, data, error: '' }) })
      .catch((error) => { if (!cancelled) setResult({ key, data: null, error: error.message || 'Request failed' }) })
    return () => { cancelled = true }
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