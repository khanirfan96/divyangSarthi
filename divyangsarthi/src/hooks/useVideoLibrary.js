import { useMemo, useState } from 'react'
import { useDebounce } from './useDebounce'
import { useVideoAnalytics, useVideoCatalog } from './usePublicData'
import { getCatalogByLanguage, normalizeCatalogVideo, getVideoId, getVideoViews, getAverageWatchTime, getVideoAnalytics } from '../utils'
import { LANGUAGES } from '../constant/constant'

export function useVideoLibrary() {
  const catalog = useVideoCatalog()
  const allAnalytics = useVideoAnalytics('all')
  const videoRecords = useMemo(() => (allAnalytics.data ? getVideoAnalytics(allAnalytics.data) : []), [allAnalytics.data])
  const [search, setSearch] = useState('')
  const [language, setLanguage] = useState('all')
  const [sort, setSort] = useState('desc')
  const debouncedSearch = useDebounce(search)

  // One Map (O(A)) + one lookup per video (O(C)); runs only when data changes.
  const joinedVideos = useMemo(() => {
    if (!catalog.data) return []
    const analyticsMap = new Map()
    for (const record of videoRecords) {
      const id = getVideoId(record)
      if (id) analyticsMap.set(id, record)
    }
    return LANGUAGES.flatMap((lang) => getCatalogByLanguage(catalog.data, lang).map((item) => {
        const video = normalizeCatalogVideo(item, lang)
        const record = analyticsMap.get(video.id)
        return {
          ...video,
          views: record ? getVideoViews(record) : null,
          averageWatchTime: record ? getAverageWatchTime(record) : null,
          thumbnail: record?.thumbnail ?? null,
        }
      }),
    )
  }, [catalog.data, videoRecords])

  const filteredVideos = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase()
    return joinedVideos.filter(
      (v) => (language === 'all' || v.language.toLowerCase() === language) && v.title.toLowerCase().includes(query),
    )
  }, [joinedVideos, debouncedSearch, language])

  const videos = useMemo(() => [...filteredVideos].sort((a, b) => {
      if (a.views === null && b.views === null) return a.title.localeCompare(b.title)
      if (a.views === null) return 1
      if (b.views === null) return -1
      return sort === 'asc' ? a.views - b.views : b.views - a.views
    }),
    [filteredVideos, sort],
  )

  // total = videos before search/language filters, so "no videos at all" and "no match" can be told apart
  return { catalog, search, setSearch, language, setLanguage, sort, setSort, videos, total: joinedVideos.length }
}