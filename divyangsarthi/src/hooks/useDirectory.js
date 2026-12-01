import { useEffect, useState } from 'react'
import { fetchDirectory } from '../api'
import { normalizeDirectory } from '../directory/normalizeDirectory'

export function useDirectory({ type, state, district, role, search, page }) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null) // { key, data, error }
  const key = [type, state, district, role, search, page, attempt].join('|')

  useEffect(() => {
    const controller = new AbortController()
    fetchDirectory({ type, state, district, role, search, page }, controller.signal)
      .then((raw) => setResult({ key, data: normalizeDirectory(raw, page), error: '' }))
      .catch((error) => {
        if (error.name === 'AbortError') return // cancelled on purpose
        setResult({ key, data: null, error: error.message || 'Request failed' })
      })
    return () => controller.abort()
  }, [key, type, state, district, role, search, page])

  const current = result?.key === key ? result : null // anything older than the current query is ignored
  return {
    status: !current ? 'loading' : current.error ? 'error' : 'success',
    data: current?.data ?? null,
    error: current?.error ?? '',
    retry: () => setAttempt((n) => n + 1),
  }
}