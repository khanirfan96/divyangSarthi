const API_BASE = 'https://micro.backend.divyangsarthi.in'

const API = {
  visitorStats: `${API_BASE}/api/analytics/visitor/stats`,
  videoCatalog: `${API_BASE}/api/content/videos-list/by-language`,
  videoAnalytics: (period = 'all') =>
    `${API_BASE}/api/analytics/dashboard/public/video?period=${encodeURIComponent(period)}`,
}

const cache = new Map()

function cachedGet(url, force = false) {
  if (force) cache.delete(url)
  if (!cache.has(url)) {
    const promise = fetch(url, { headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed (${response.status})`)
        return response.json()
      })
      .catch((error) => {
        cache.delete(url)
        throw error
      })
    cache.set(url, promise)
  }
  return cache.get(url)
}

export const fetchVisitorStats = ({ force = false } = {}) => cachedGet(API.visitorStats, force)
export const fetchVideoCatalog = ({ force = false } = {}) => cachedGet(API.videoCatalog, force)
export const fetchVideoAnalytics = ({ period = 'all', force = false } = {}) => cachedGet(API.videoAnalytics(period), force)