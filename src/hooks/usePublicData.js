import { fetchDemographics, fetchPublicStateSummary, fetchPublicSummary, fetchVisitorStats } from '../api'
import { normalizeDemographics } from '../collaboration/normalize'
import { usePolledQuery } from './usePolledQuery'
import { useResource } from './useResource'

// Each component loads only the data it shows. Components asking for the same data share one request.

// How often the live counters re-fetch while the page is open.
const STATS_POLL_MS = 30_000

// Live counters: polled with TanStack Query. force: true skips api.js's session cache so every poll hits the API.
export const useVisitorStats = () => usePolledQuery(['visitor-stats'], () => fetchVisitorStats({ force: true }), STATS_POLL_MS)

export const usePublicSummary = () => usePolledQuery(['public-summary'], () => fetchPublicSummary({ force: true }), STATS_POLL_MS)

// Loaded once per session (cached per URL in api.js).
export const usePublicStateSummary = () => useResource((force) => fetchPublicStateSummary({ force }), [])

// { gender: [{ label, value }], age: [{ label, value }] } - the shape GenderCard / AgeCard expect
export const useDemographics = () => useResource((_force, signal) => fetchDemographics({ signal }).then(normalizeDemographics), [])
