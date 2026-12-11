import { fetchPublicStateSummary, fetchPublicSummary, fetchVideoAnalytics, fetchVideoCatalog, fetchVisitorStats } from '../api'
import { useResource } from './useResource'

// Each component loads only the data it shows. The fetchers are cached per URL for the session,
// so several components (or pages) asking for the same data share one request.

export const useVisitorStats = () => useResource((force) => fetchVisitorStats({ force }), [])

export const usePublicSummary = () => useResource((force) => fetchPublicSummary({ force }), [])

export const usePublicStateSummary = () => useResource((force) => fetchPublicStateSummary({ force }), [])

export const useVideoCatalog = () => useResource((force) => fetchVideoCatalog({ force }), [])

// period: 'all' | 'last_1_day' | 'last_7_days' ...
export const useVideoAnalytics = (period) => useResource((force) => fetchVideoAnalytics({ period, force }), [period])
