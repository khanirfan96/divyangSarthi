import { useQuery } from '@tanstack/react-query'
import { useCallback, useMemo } from 'react'

// Live data: re-fetches every `interval` ms while the tab is visible, and again when the tab regains focus.
// Returns the same { status: 'loading' | 'error' | 'success', data, error, retry } shape as useResource,
// so components can switch between the two hooks unchanged.
// If a background refresh fails, the last good data stays on screen instead of an error.
export function usePolledQuery(queryKey, queryFn, interval) {
  const query = useQuery({
    queryKey,
    queryFn,
    refetchInterval: interval,
    refetchIntervalInBackground: false,
  })
  const { refetch, data, isPending, isFetching, error } = query

  const retry = useCallback(() => { refetch() }, [refetch])

  return useMemo(() => {
    if (data !== undefined) return { status: 'success', data, error: '', retry }
    if (isPending || isFetching) return { status: 'loading', data: null, error: '', retry }
    return { status: 'error', data: null, error: error?.message || 'Request failed', retry }
  }, [data, isPending, isFetching, error, retry])
}
