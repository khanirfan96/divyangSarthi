import { useCallback, useState } from 'react'
import { useParams } from '@tanstack/react-router'
import { CalendarDays, MapPin } from 'lucide-react'
import { GALLERY_TYPES } from '../constant/constant'
import StatusPanel from '../components/StatusPanel'
import EventCard from '../components/EventCard'
import Skeleton from '../components/Skeleton'
import Modal from '../components/Modal'
import VideoPlayer from '../components/VideoPlayer'
import { useResource } from '../hooks/useResource'
import { fetchEvents } from '../api'
import { findArray, formatDate } from '../utils'

// Opened from the Gallery menu: /gallery/<slug> picks Events, Workshops or Podcasts (the router rejects other slugs)
export default function Events() {
  const { type: slug } = useParams({ from: '/gallery/$type' })
  const { type, label } = GALLERY_TYPES.find((t) => t.slug === slug) ?? GALLERY_TYPES[0]
  const [selected, setSelected] = useState(null)
  const closeModal = useCallback(() => setSelected(null), [])

  // Only the open tab runs its request, and fetchEvents caches by type, so each tab loads once, the first time it is opened
  const events = useResource(() => fetchEvents(type), [type])
  const loading = events.status === 'loading'
  const items = findArray(events.data).filter((item) => item.Status !== false) // hide inactive items

  return (
    // Centred like the other menu pages: at most 3 cards of ~370px across, with breathing room at the sides
    <section className="mx-auto max-w-300 space-y-6 px-4 pt-8 sm:px-6 sm:pt-10">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{label}</h1>

      {/* While loading, the grid keeps its height with skeleton cards so the page doesn't jump */}
      <StatusPanel status={loading ? 'success' : events.status} error={events.error} onRetry={events.retry} empty={!loading && !items.length}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading ? Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-110" rounded="rounded-2xl" color="bg-slate-200/60" />)
            : items.map((item) => <EventCard key={item.id} event={item} onOpen={setSelected} />)}
        </div>
      </StatusPanel>

      {selected && (
        <Modal label={selected.name} onClose={closeModal}>
          <div className="aspect-video shrink-0 bg-black">
            {selected.videoUrl
              ? <VideoPlayer url={selected.videoUrl} title={selected.name} poster={selected.thumbnailUrl} />
              : selected.thumbnailUrl && <img src={selected.thumbnailUrl} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="space-y-3 overflow-y-auto p-6">
            <h2 className="text-xl font-bold leading-snug text-slate-900">{selected.name}</h2>
            <div className="flex flex-wrap gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} />{formatDate(selected.date)}</span>
              {selected.location && <span className="inline-flex items-center gap-1.5"><MapPin size={15} />{selected.location}</span>}
            </div>
            <p className="whitespace-pre-line leading-relaxed text-slate-600">{selected.content}</p>
          </div>
        </Modal>
      )}
    </section>
  )
}