
import axios from 'axios'
import { PAGE_SIZE } from './constant/constant'
import { findArray, getVideoViews, normalizeVideo } from './utils'

const API_BASE = 'https://micro.backend.divyangsarthi.in'

// Axios instance
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    Accept: 'application/json',
  },
})

const API = {
  visitorStats: '/api/analytics/visitor/stats',

  videoCatalog: '/api/content/videos-list/by-language',

  videoAnalytics: (period = 'all') => `/api/analytics/dashboard/public/video?period=${encodeURIComponent(period)}`,
}

// Cache
const cache = new Map()

// Common GET request with caching.
// force: true skips a finished response but joins a request that is still running,
// so two callers at once (e.g. React StrictMode's double effect) still make one request.
function cachedGet(url, force = false) {
  const entry = cache.get(url)
  if (entry && !(force && entry.settled)) return entry.promise

  const record = { settled: false, promise: null }
  record.promise = apiClient.get(url).then((response) => response.data)
  record.promise.then(
    () => { record.settled = true },
    () => { if (cache.get(url) === record) cache.delete(url) }, // failures are not cached
  )
  cache.set(url, record)
  return record.promise
}

export const fetchDirectoryFilters = ({ type = 'institutes', state = '' } = {}) => {
  const params = new URLSearchParams({ page: '1', limit: '1' })
  if (state) params.set('state', state)
  return cachedGet(`/api/analytics/public/locator/${type}?${params}`)
}

// Directory API
export async function fetchDirectory({ type, page, state, district, role, search }, signal) {
  const params = { page, limit: PAGE_SIZE, state, district, role, search }

  // Remove empty or undefined parameters
  Object.keys(params).forEach((key) => {
    if (!params[key]) {
      delete params[key]
    }
  })

  const response = await apiClient.get(
    `/api/analytics/public/locator/${type}`,
    {
      params,
      signal,
    }
  )

  return response.data
}

// Visitor Stats
export const fetchVisitorStats = ({ force = false } = {}) => cachedGet(API.visitorStats, force)

// Public platform summary (landing page stats, Impact KPIs). Cached; pass force: true to always hit the network.
export const fetchPublicSummary = ({ force = false } = {}) => cachedGet('/api/analytics/public/summary', force)

// State-wise counts (landing page collaboration cards, Impact state table). Cached; force: true skips the cache.
export const fetchPublicStateSummary = ({ force = false } = {}) => cachedGet('/api/analytics/public/state-summary', force)

// Video Catalog
export const fetchVideoCatalog = ({ force = false } = {}) => cachedGet(API.videoCatalog, force)

// Video Analytics
export const fetchVideoAnalytics = ({ period = 'all', force = false } = {}) => cachedGet(API.videoAnalytics(period), force)

// Impact dashboard demographics (summary and state-wise data reuse fetchPublicSummary / fetchPublicStateSummary).
const get = (url) => ({ signal } = {}) => apiClient.get(url, { signal }).then((response) => response.data)
export const fetchDemographics = get('/api/analytics/demographics')


// Trending: one cached request per language, so a tab that has loaded never refetches.
// Loaded items are also kept by id, as the fallback for the detail page.
const trendingById = new Map()
export const fetchTrending = (language) => cachedGet(`/api/content/videos/trending?limit=10&language=${language}`).then((raw) => {
    const videos = findArray(raw).map((item) => normalizeVideo(item, language))
    videos.forEach((video) => video.id && trendingById.set(video.id, video))
    return videos
  })

// Detail: if the request fails, use the item already loaded in the trending cache before giving up
export const fetchVideo = (id) => cachedGet(`/api/content/videos/${encodeURIComponent(id)}`)
    .then((raw) => normalizeVideo(raw?.data ?? raw, ''))
    .catch((error) => trendingById.get(id) ?? Promise.reject(error))

// Watch counts: fetched once per session and kept as Map(resourceId -> count). A failure is not cached.
let watchCounts
export const fetchWatchCounts = () =>
(watchCounts ??= apiClient.get('/api/analytics/video/public/watch-counts')
  .then(({ data }) => new Map(findArray(data).map((r) => [String(r.resourceId), getVideoViews(r)])))
  .catch((error) => { watchCounts = null; throw error }))

// Events / workshops / podcasts: cached by type
export const fetchEvents = (type) => cachedGet(`/api/admin/events/getevents/${type}`)
