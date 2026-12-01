import { useRef, useState } from 'react'
import { Search, ArrowUpDown, Play } from 'lucide-react'
import { useVirtualizer } from '@tanstack/react-virtual'
import { useVideoLibrary } from '../hooks/useVideoLibrary'
import StatusPanel from './StatusPanel'
import { formatNumber, formatDuration } from '../utils'
import VideoModal from './VideoModal'

const COLUMNS = '2.4fr 1fr 1.2fr 1fr 1.2fr'

const languageStyle = {
  English: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
  Hindi: 'bg-amber-50 text-amber-700 ring-amber-100',
}

function Thumb({ src, title, playable }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative h-11 w-18 shrink-0 overflow-hidden rounded-lg">
      {!src || failed ? (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center bg-linear-to-br from-indigo-100 to-violet-100 text-sm font-bold text-indigo-500"
        >
          {title?.trim()?.charAt(0)?.toUpperCase() || '?'}
        </div>
      ) : (
        <img
          src={src}
          decoding="async"
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full bg-slate-100 object-cover ring-1 ring-slate-200"
        />
      )}
      {playable && (
        <span className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
          <span className="rounded-full bg-white/90 p-1.5 text-indigo-700 shadow"><Play size={12} fill="currentColor" /></span>
        </span>
      )}
    </div>
  )
}

export default function VideoLibrary() {
  const library = useVideoLibrary()
  const [selected, setSelected] = useState(null)

  const parentRef = useRef(null)

  // eslint-disable-next-line react-hooks/incompatible-library
  const rowVirtualizer = useVirtualizer({
    count: library.videos.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 72,
    overscan: 10,
  })

  const virtualRows = rowVirtualizer.getVirtualItems()

  const isEmpty =
    library.catalog.status === 'success' &&
    library.videos.length === 0

  return (
    <section className="space-y-6">

      {/* Header */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">Content</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Video library</h2>
        <p className="mt-1 text-sm text-slate-500">Search videos and compare their analytics.</p>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm md:flex-row md:items-center">

        <label className="relative flex-1">
          <span className="sr-only">Search video title</span>

          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={library.search}
            onChange={(event) => library.setSearch(event.target.value)}
            placeholder="Search by video title..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
          />
        </label>

        <label className="sr-only" htmlFor="language-filter">
          Filter by language
        </label>

        <select
          id="language-filter"
          value={library.language}
          onChange={(event) => library.setLanguage(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
        >
          <option value="all">All languages</option>
          <option value="english">English</option>
          <option value="hindi">Hindi</option>
        </select>

        <button
          onClick={() =>
            library.setSort(
              library.sort === 'asc' ? 'desc' : 'asc'
            )
          }
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95"
        >
          <ArrowUpDown size={16} />

          {library.sort === 'asc'
            ? 'Views: low to high'
            : 'Views: high to low'}
        </button>
      </div>

      {/* Video table */}
      <StatusPanel
        status={library.catalog.status}
        error={library.catalog.error}
        onRetry={library.catalog.retry}
        empty={isEmpty}
      >

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h3 className="font-semibold text-slate-900">Videos</h3>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {library.videos.length} results
            </span>
          </div>

          {/* Scrollable virtual table */}
          <div ref={parentRef} className="h-125 overflow-auto">
            <div role="table" aria-label="Videos with analytics" className="min-w-180">

              {/* Header uses the same grid as the rows so columns align */}
              <div
                role="row"
                className="sticky top-0 z-10 grid items-center border-b border-slate-100 bg-slate-50/95 text-xs font-semibold uppercase tracking-wider text-slate-500 backdrop-blur"
                style={{ gridTemplateColumns: COLUMNS }}
              >
                <div role="columnheader" className="px-5 py-3">Title</div>
                <div role="columnheader" className="px-4 py-3">Language</div>
                <div role="columnheader" className="px-4 py-3">Category</div>
                <div role="columnheader" className="px-4 py-3 text-right">Views</div>
                <div role="columnheader" className="px-5 py-3 text-right">Avg. watch time</div>
              </div>

              <div
                role="rowgroup"
                style={{ height: `${rowVirtualizer.getTotalSize()}px`, position: 'relative' }}
              >
                {virtualRows.map((virtualRow) => {
                  const video = library.videos[virtualRow.index]

                  return (
                    <div
                      role="row"
                      key={video.id || `${video.title}-${virtualRow.index}`}
                      onClick={() => video.videoUrl && setSelected(video)}
                      className={`group absolute left-0 top-0 grid w-full items-center border-b border-slate-100 text-sm transition-colors hover:bg-indigo-50/40 ${video.videoUrl ? 'cursor-pointer' : ''}`}
                      style={{
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                        gridTemplateColumns: COLUMNS,
                      }}
                    >
                      <div role="cell" className="flex min-w-0 items-center px-5">
                        <button
                          type="button"
                          disabled={!video.videoUrl}
                          onClick={(e) => { e.stopPropagation(); setSelected(video) }}
                          aria-label={video.videoUrl ? `Play ${video.title}` : undefined}
                          className="flex min-w-0 items-center gap-3 rounded-lg text-left disabled:cursor-default"
                        >
                          <Thumb src={video.thumbnail} title={video.title} playable={!!video.videoUrl} />
                          <span className="truncate font-medium text-slate-900 transition-colors group-hover:text-indigo-700" title={video.title}>
                            {video.title}
                          </span>
                        </button>
                      </div>

                      <div role="cell" className="px-4">
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${languageStyle[video.language] ?? 'bg-slate-100 text-slate-600 ring-slate-200'}`}>
                          {video.language}
                        </span>
                      </div>

                      <div role="cell" className="truncate px-4 text-slate-600">
                        {video.category}
                      </div>

                      <div role="cell" className={`px-4 text-right tabular-nums ${video.views === null ? 'text-slate-400' : 'font-semibold text-slate-800'}`}>
                        {video.views === null
                          ? 'N/A'
                          : formatNumber(video.views)}
                      </div>

                      <div role="cell" className={`px-5 text-right tabular-nums ${video.averageWatchTime == null ? 'text-slate-400' : 'text-slate-700'}`}>
                        {video.averageWatchTime == null
                          ? 'N/A'
                          : formatDuration(video.averageWatchTime)}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {library.videos.length === 0 && (
              <p className="p-10 text-center text-sm text-slate-500">
                No videos match your search and filters.
              </p>
            )}
          </div>

        </div>
      </StatusPanel>

      {selected && <VideoModal video={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}