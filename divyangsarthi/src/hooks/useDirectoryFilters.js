import { useMemo } from 'react'
import { fetchDirectoryFilters } from '../api'
import { useResource } from './useResource'

// Trim, drop empties, de-duplicate and sort
const clean = (list) =>
  [...new Set((Array.isArray(list) ? list : []).map((v) => String(v ?? '').trim()).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b),
  )

// Keep a value that came from the URL selectable even if the API list doesn't contain it
const withSelected = (list, selected) => (selected && !list.includes(selected) ? [selected, ...list] : list)

export function useDirectoryFilters({ type, state, district }) {
  // States don't depend on the selected state, so they are loaded once per tab
  const statesRes = useResource(() => fetchDirectoryFilters({ type }), [type])
  // Districts are requested with the selected state so the API can narrow them
  const districtsRes = useResource(() => fetchDirectoryFilters({ type, state }), [type, state])

  const states = useMemo(() => withSelected(clean(statesRes.data?.filters?.states), state), [statesRes.data, state])
  const districts = useMemo(
    () => withSelected(clean(districtsRes.data?.filters?.districts), district),
    [districtsRes.data, district],
  )

  return {
    states,
    districts,
    statesLoading: statesRes.status === 'loading',
    districtsLoading: districtsRes.status === 'loading',
    statesError: statesRes.status === 'error',
    districtsError: districtsRes.status === 'error',
  }
}