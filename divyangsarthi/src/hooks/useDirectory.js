import { fetchDirectory } from '../api'
import { normalizeDirectory } from '../directory/normalizeDirectory'
import { useResource } from './useResource'

// One page of the directory. A newer query cancels the request still running for the previous one.
export function useDirectory({ type, state, district, role, search, page }) {
  return useResource(
    (_force, signal) => fetchDirectory({ type, state, district, role, search, page }, signal).then((raw) => normalizeDirectory(raw, page)),
    [type, state, district, role, search, page],
  )
}
