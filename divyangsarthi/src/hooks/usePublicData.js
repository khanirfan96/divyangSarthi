import { fetchDemographics, fetchPublicStateSummary, fetchPublicSummary, fetchVideoAnalytics, fetchVideoCatalog, fetchVisitorStats } from '../api'
import { normalizeDemographics } from '../impact/normalize'
import { useResource } from './useResource'

// Each component loads only the data it shows. The fetchers are cached per URL for the session,
// so several components (or pages) asking for the same data share one request.

export const useVisitorStats = () => useResource((force) => fetchVisitorStats({ force }), [])

export const usePublicSummary = () => useResource((force) => fetchPublicSummary({ force }), [])

export const usePublicStateSummary = () => useResource((force) => fetchPublicStateSummary({ force }), [])

// { gender: [{ label, value }], age: [{ label, value }] } - the shape GenderCard / AgeCard expect
export const useDemographics = () => useResource((_force, signal) => fetchDemographics({ signal }).then(normalizeDemographics), [])

export const useVideoCatalog = () => useResource((force) => fetchVideoCatalog({ force }), [])

// period: 'all' | 'last_1_day' | 'last_7_days' ...
export const useVideoAnalytics = (period) => useResource((force) => fetchVideoAnalytics({ period, force }), [period])
