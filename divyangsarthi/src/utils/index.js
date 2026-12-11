export function findArray(value, preferredKeys = []) {
  if (Array.isArray(value)) return value
  if (!value || typeof value !== 'object') return []
  for (const key of preferredKeys) {
    if (Array.isArray(value[key])) return value[key]
  }
  for (const key of ['data', 'result', 'results', 'records', 'items', 'videos', 'Video', 'video']) {
    if (Array.isArray(value[key])) return value[key]
  }
  for (const child of Object.values(value)) {
    if (Array.isArray(child)) return child
    if (child && typeof child === 'object') {
      const nested = findArray(child)
      if (nested.length) return nested
    }
  }
  return []
}

function findObject(value, keys = []) {
  if (!value || typeof value !== 'object') return {}
  for (const key of keys) {
    if (value[key] && typeof value[key] === 'object' && !Array.isArray(value[key])) return value[key]
  }
  if (value.data && typeof value.data === 'object' && !Array.isArray(value.data)) return value.data
  return value
}

export function firstDefined(...values) {
  return values.find((value) => value !== undefined && value !== null && value !== '')
}

export function toNumber(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string') {
    const parsed = Number(value.replace(/,/g, '').trim())
    if (Number.isFinite(parsed)) return parsed
  }
  return null
}

const numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 1 })
export function formatNumber(value) {
  const number = toNumber(value)
  return number === null ? 'N/A' : numberFormat.format(number)
}

export function formatDuration(value) {
  const seconds = toNumber(value)
  if (seconds === null) return 'N/A'
  if (seconds >= 3600) return `${(seconds / 3600).toFixed(1)} hrs`
  if (seconds >= 60) return `${Math.round(seconds / 60)} min`
  return `${Math.round(seconds)} sec`
}

// Shallowest match wins, so it works with or without a { data: {...} } wrapper.
export function findNumber(payload, keys) {
  const queue = [payload]
  while (queue.length) {
    const node = queue.shift()
    if (!node || typeof node !== 'object' || Array.isArray(node)) continue
    for (const key of keys) {
      const n = toNumber(node[key])
      if (n !== null) return n
    }
    queue.push(...Object.values(node))
  }
  return null
}

export function getVideoSummary(payload) {
  return {
    totalViews: findNumber(payload, ['totalViews', 'total_views']),
    totalWatchTimeHrs: findNumber(payload, ['totalWatchTimeHrs', 'totalWatchTimeHours', 'total_watch_time_hrs']),
  }
}

function findVideoRecordsArray(payload) {
  const queue = [payload]
  while (queue.length) {
    const node = queue.shift()
    if (Array.isArray(node)) {
      if (node.length && node[0] && typeof node[0] === 'object' && 'resourceId' in node[0]) return node
      continue
    }
    if (node && typeof node === 'object') queue.push(...Object.values(node))
  }
  return []
}

export function getVideoAnalytics(payload) {
  return findVideoRecordsArray(payload).filter(
    (item) => String(item.sourceModel ?? item.resourceType ?? 'Video').toLowerCase() === 'video',
  )
}

export function getVideoId(record) {
  return String(firstDefined(record?._id, record?.resourceId, record?.resource_id, record?.id, ''))
}

export function getVideoViews(record) {
  return toNumber(firstDefined(record?.views, record?.watchCount, record?.count, record?.totalViews, record?.total_views, record?.viewCount, record?.view_count, record?.videoViews))
}

export function getAverageWatchTime(record) {
  const exact = toNumber(record?.avgWatchTimeSeconds)
  if (exact !== null) return exact
  const key = Object.keys(record ?? {}).find((k) => /(avg|average)/i.test(k) && /watch/i.test(k))
  return key ? toNumber(record[key]) : null
}

export function getTopStates(payload) {
  const root = findObject(payload, ['data', 'result'])
  const source = firstDefined(root.stateWise, root.state_wise, root.states, root.topStates, root.top_states, root.stateAnalytics)
  const records = Array.isArray(source) ? source : findArray(root, ['stateWise', 'state_wise', 'states', 'topStates', 'top_states'])
  return records.map((item) => ({
    state: firstDefined(item.state, item.stateName, item.state_name, item.name, 'Unknown'),
    views: toNumber(firstDefined(item.videoViews, item.video_views, item.views, item.totalViews, item.total_views)) ?? 0,
  })).sort((a, b) => b.views - a.views).slice(0, 5)
}

export function getCatalogByLanguage(payload, language) {
  if (!payload || typeof payload !== 'object') return []
  const langKey = language.toLowerCase()
  const candidates = [
    payload[langKey], payload[langKey.toUpperCase()],
    payload.data?.[langKey], payload.data?.[langKey.toUpperCase()],
    payload.result?.[langKey], payload.result?.[langKey.toUpperCase()],
    payload[language], payload.data?.[language],
  ]
  const found = candidates.find(Array.isArray)
  if (found) return found
  // Some APIs return a single flat list with language on each record.
  return findArray(payload).filter((item) => String(item.language || item.lang || '').toLowerCase().startsWith(langKey))
}

function findVideoUrl(video) {
  // 1) common explicit field names
  for (const key of ['video', 'youtubeUrl', 'videoUrl', 'video_url', 'videoLink', 'video_link', 'videoSrc', 'hlsUrl', 'streamUrl']) {
    const value = video?.[key]
    if (typeof value === 'string' && /^https?:\/\//i.test(value)) return value
  }
  // 2) any string (also nested) that looks like a video file or a YouTube/Vimeo link
  const looksLikeVideo = (s) =>
    typeof s === 'string' && /^https?:\/\//i.test(s) &&
    (/\.(mp4|webm|ogg|mov|m3u8)(\?|#|$)/i.test(s) || /youtu\.?be|vimeo\.com/i.test(s))
  const queue = [video]
  while (queue.length) {
    const node = queue.shift()
    if (!node || typeof node !== 'object') continue
    for (const value of Object.values(node)) {
      if (looksLikeVideo(value)) return value
      if (value && typeof value === 'object') queue.push(value)
    }
  }
  return null
}

export function normalizeCatalogVideo(video, language) {
  return {
    id: String(firstDefined(video._id, video.id, video.videoId, video.video_id, video.resourceId) ?? ''),
    title: firstDefined(video.title, video.name, video.videoTitle, video.video_title, 'Untitled video'),
    language,
    category: String(firstDefined(video.category?.name, video.categoryName, video.category, video.genre, 'N/A')),
    videoUrl: findVideoUrl(video),
  }
}

export const normalizeVideo = (item, language) => ({
  ...normalizeCatalogVideo(item, firstDefined(item.language, language)),
  thumbnail: firstDefined(item.thumbnail, item.thumbnailUrl, item.image) ?? null,
  views: getVideoViews(item),
})

const PARAM_TO_STATS_KEY = {
  all: 'today',
  last_1_day: 'yesterday',
  last_7_days: 'thisWeek',
}

export function getVisitorStatsByParam(statsPayload, param) {
  const root = statsPayload?.data ?? statsPayload ?? {}
  const key = PARAM_TO_STATS_KEY[param] ?? 'today'
  const section = root[key] ?? {}

  return {
    visitors: section.visitors ?? null,
    pageViews: section.pageViews ?? null,
  }
}

export const formatDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(+date) ? '' : date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}


