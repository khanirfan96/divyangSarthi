import { useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react'
import SegmentedControl from './SegmentedControl'
import StatusPanel from './StatusPanel'
import { useResource } from '../hooks/useResource'
import { fetchTrending } from '../api'
import { LANGUAGES } from '../constant/constant'

const tabs = LANGUAGES.map((language) => ({ id: language, label: language }))
// 4 cards per row on large screens (3 gaps of 1rem), 2 on tablets, 1 on phones
const card = 'w-[80%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]'
const arrow = 'rounded-full border border-slate-200 bg-white p-2.5 text-slate-600 shadow-sm transition hover:border-indigo-200 hover:text-indigo-700 active:scale-95'

export default function TrendingVideos() {
  const [language, setLanguage] = useState(LANGUAGES[0])
  // fetchTrending is cached per language, so going back to a loaded tab makes no new request
  const trending = useResource(() => fetchTrending(language), [language])
  const loading = trending.status === 'loading'
  const videos = trending.data ?? []
  const track = useRef(null)

  const scroll = (direction) => track.current?.scrollBy({ left: direction * (track.current.clientWidth + 16), behavior: 'smooth' })

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900"><Flame size={20} className="text-orange-500" />Trending videos</h2>
        <SegmentedControl label="Trending language" items={tabs} value={language} onChange={setLanguage} />
      </div>

      {/* While loading, the carousel stays and shows skeleton cards, so the page height does not jump */}
      <StatusPanel status={loading ? 'success' : trending.status} error={trending.error} onRetry={trending.retry} empty={!loading && !videos.length}>
        <div key={language} ref={track} role="region" aria-roledescription="carousel" aria-label={`Trending ${language} videos`}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-none] [&::-webkit-scrollbar]:hidden"
        >
          {loading
            ? Array.from({ length: 4 }, (_, i) => (
                <div key={i} className={`${card} animate-pulse overflow-hidden rounded-2xl border border-slate-200/80 bg-white`}>
                  <div className="aspect-video bg-slate-200" />
                  <div className="h-28 space-y-2 p-4"><div className="h-4 w-4/5 rounded bg-slate-200" /><div className="h-4 w-2/5 rounded bg-slate-100" /></div>
                </div>
              ))
            : videos.map((video) => (
                <Link key={video.id} to="/video/$id" params={{ id: video.id }} className={`${card} group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md`}>
                  <div className="relative grid aspect-video place-items-center bg-linear-to-br from-indigo-100 to-violet-100 text-3xl font-bold text-indigo-300">
                    {video.title.charAt(0).toUpperCase()}
                    {video.thumbnail && <img src={video.thumbnail} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} className="absolute inset-0 h-full w-full object-cover" />}
                  </div>
                  <div className="h-28 space-y-2 p-4">
                    <p className="line-clamp-2 min-h-11 font-medium leading-snug text-slate-900 group-hover:text-indigo-700">{video.title}</p>
                    <span className="inline-flex rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium capitalize text-indigo-700 ring-1 ring-indigo-100">{video.language}</span>
                  </div>
                </Link>
              ))}
        </div>
      </StatusPanel>

      {videos.length > 0 && (
        <div className="flex justify-center gap-3">
          <button type="button" onClick={() => scroll(-1)} aria-label="Previous videos" className={arrow}><ChevronLeft size={18} /></button>
          <button type="button" onClick={() => scroll(1)} aria-label="Next videos" className={arrow}><ChevronRight size={18} /></button>
        </div>
      )}
    </section>
  )
}