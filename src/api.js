import axios from 'axios'
import { PAGE_SIZE } from './constant/constant'

const API_BASE = 'https://micro.backend.divyangsarthi.in'

// Axios instance
const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    Accept: 'application/json',
  },
})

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
export const fetchVisitorStats = ({ force = false } = {}) => cachedGet('/api/analytics/visitor/stats', force)

// Public platform summary (landing page stats, Collaboration totals). Cached; pass force: true to always hit the network.
export const fetchPublicSummary = ({ force = false } = {}) => cachedGet('/api/analytics/public/summary', force)

// State-wise counts (landing page collaboration cards, Collaboration table and map). Cached; force: true skips the cache.
export const fetchPublicStateSummary = ({ force = false } = {}) => cachedGet('/api/analytics/public/state-summary', force)

// Resource Hub: every video, by language -> { English: [video], Hindi: [video] }. Cached for the session (~540 KB).
// A video: { id, title, category, language, thumbnail, video (mp4), youtubeUrl, tlmUrl, taskAnalysisUrl, isNew, views }
const toVideo = (v) => ({
  id: String(v._id),
  title: v.title?.trim() || 'Untitled video',
  category: v.category ?? '',
  language: v.language ?? '',
  thumbnail: v.gif || v.thumbnail || '',
  video: v.video || '',
  youtubeUrl: v.youtubeUrl?.trim() || '',
  tlmUrl: v.tlmUrl || '',
  taskAnalysisUrl: v.taskAnalysisUrl || '',
  isNew: v.isNewVideo === true || v.isNewVideo === 'true',
  views: Number(v.watchCount) || 0,
})
export const fetchVideoLibrary = ({ force = false } = {}) => cachedGet('/api/content/videos-list/by-language', force).then((raw) => {
  const data = raw?.data ?? {}
  return { English: (data.english ?? []).map(toVideo), Hindi: (data.hindi ?? []).map(toVideo) }
})

// Content Analytics: video views and watch time for one period (see ANALYTICS_PERIODS). Cached per period.
// -> { summary: { totalViews, totalWatchTimeHrs, avgWatchTimeSeconds, *Change (% vs previous period, null for all time) },
//      states: [{ id, name, views }] (Indian states only), topStates: [{ name, views }] (10),
//      videos: [{ id, title, thumbnail, views, watchHrs, avgSeconds }] (most viewed first) }
export const fetchContentAnalytics = ({ period, force = false }) =>
  cachedGet(`/api/analytics/dashboard/public/video?period=${encodeURIComponent(period)}`, force).then((raw) => {
    const data = raw?.data ?? {}
    const state = (s) => ({ id: String(s.state ?? '').trim().toLowerCase(), name: String(s.state ?? '').trim(), views: Number(s.views) || 0 })
    return {
      summary: data.summary ?? {},
      states: (data.viewsByRegion ?? []).map(state).filter((s) => s.id && s.id !== 'unknown'),
      topStates: (data.topStatesByViews ?? []).map(state).filter((s) => s.id && s.id !== 'unknown').slice(0, 10),
      videos: (data.topVideos ?? []).map((v) => ({
        id: String(v.resourceId),
        title: v.title?.trim() || 'Untitled video',
        thumbnail: v.thumbnail || '',
        views: Number(v.views) || 0,
        watchHrs: Number(v.totalWatchTimeHrs) || 0,
        avgSeconds: Number(v.avgWatchTimeSeconds) || 0,
      })).sort((a, b) => b.views - a.views),
    }
  })

// Gender and age breakdown (Collaboration page charts)
export const fetchDemographics = ({ signal } = {}) => apiClient.get('/api/analytics/demographics', { signal }).then((response) => response.data)

// Events / workshops / podcasts: cached by type
export const fetchEvents = (type) => cachedGet(`/api/admin/events/getevents/${type}`)

// CAPTCHA: the session lives in a cookie, so these calls send credentials.
// Responses are { success, message, data }; failures carry the server's message (see apiErrorMessage).
const withSession = { withCredentials: true }
const payload = (response) => response.data?.data ?? response.data
export const fetchCaptcha = (type = 'visual') => apiClient.get(`/api/recaptcha/${type}`, withSession).then(payload) // { captchaId, captchaSvg | questionSvg, question }
export const verifyCaptcha = (captchaId, code) => apiClient.post('/api/recaptcha/verify', { captchaId, code }, withSession).then((r) => r.data)
export const fetchCaptchaAudio = (captchaId) => apiClient.get(`/api/recaptcha/audio/${encodeURIComponent(captchaId)}`, withSession).then(payload) // { audioUrl }

// Email one-time code (needs a verified captcha) and the Contact Us form
export const sendEmailOtp = (email, captchaId) => apiClient.post('/api/auth/send-otp', { email, captchaId }, withSession).then((r) => r.data)
export const verifyEmailOtp = (email, otp) => apiClient.post('/api/auth/verify-otp', { email, otp }, withSession).then((r) => r.data)
export const submitContactMessage = (form) => apiClient.post('/api/analytics/getInTouch', form, withSession).then((r) => r.data)

export const apiErrorMessage = (error, fallback) => error?.response?.data?.message || error?.response?.data?.error || fallback
