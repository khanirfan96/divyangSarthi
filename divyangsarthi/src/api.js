
import axios from 'axios'
import { PAGE_SIZE } from './constant/constant'

const API_BASE = 'https://micro.backend.divyangsarthi.in'

// Axios instance
const apiClient = axios.create({ baseURL: API_BASE,
  headers: {
    Accept: 'application/json',
  },
})

const API = {
  visitorStats: '/api/analytics/visitor/stats',

  videoCatalog: '/api/content/videos-list/by-language',

  videoAnalytics: (period = 'all') =>
    `/api/analytics/dashboard/public/video?period=${encodeURIComponent(period)}`,
}

// Cache
const cache = new Map()

// Common GET request with caching
function cachedGet(url, force = false) {
  if (force) {
    cache.delete(url)
  }

  if (!cache.has(url)) {
    const promise = apiClient.get(url)
      .then((response) => response.data)
      .catch((error) => {
        cache.delete(url)
        throw error
      })
    cache.set(url, promise)
  }
  return cache.get(url)
}

export const fetchDirectoryFilters = ({ type = 'institutes', state = '' } = {}) => {
  const params = new URLSearchParams({ page: '1', limit: '1' })
  if (state) params.set('state', state)
  return cachedGet(`/api/analytics/public/locator/${type}?${params}`)
}

// Directory API
export async function fetchDirectory( { type, page, state, district, role, search }, signal ) {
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

// Video Catalog
export const fetchVideoCatalog = ({ force = false } = {}) => cachedGet(API.videoCatalog, force)

// Video Analytics
export const fetchVideoAnalytics = ({ period = 'all', force = false } = {}) => cachedGet(API.videoAnalytics(period), force)

// Impact dashboard. Deliberately not cached, so Refresh always hits the network.
const get = (url) => ({ signal } = {}) => apiClient.get(url, { signal }).then((response) => response.data)
export const fetchImpactSummary = get('/api/analytics/public/summary')
export const fetchStateSummary = get('/api/analytics/public/state-summary')
export const fetchDemographics = get('/api/analytics/demographics')
