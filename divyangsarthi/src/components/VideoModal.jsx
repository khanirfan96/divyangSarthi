import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { formatNumber, formatDuration } from '../utils'

function getYouTubeEmbed(url) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/)
  return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0` : null
}

export default function VideoModal({ video, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const [failed, setFailed] = useState(false)
  const embed = getYouTubeEmbed(video.videoUrl)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden' // lock page scroll behind the modal
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') return onClose()
      if (event.key !== 'Tab') return
      // keep keyboard focus inside the dialog
      const items = dialogRef.current?.querySelectorAll('button, video, iframe, [href], [tabindex]:not([tabindex="-1"])')
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.() // return focus to the row that opened the modal
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="relative aspect-video w-full bg-black">
          {embed ? (
            <iframe
              src={embed}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          ) : failed ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-slate-300">
              <p>This video couldn’t be played in the browser.</p>
              <a href={video.videoUrl} target="_blank" rel="noreferrer" className="font-medium text-indigo-300 underline">
                Open the video in a new tab
              </a>
            </div>
          ) : (
            <video
              src={video.videoUrl}
              poster={video.thumbnail || undefined}
              controls
              autoPlay
              playsInline
              onError={() => setFailed(true)}
              className="h-full w-full"
            />
          )}

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 active:scale-95"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-3 p-5">
          <h3 className="text-lg font-semibold leading-snug text-slate-900">{video.title}</h3>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-700 ring-1 ring-indigo-100">{video.language}</span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
              {typeof video.category === 'object' ? video.category?.name || 'N/A' : video.category}
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 ring-1 ring-emerald-100">
              {formatNumber(video.views)} views
            </span>
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700 ring-1 ring-amber-100">
              Avg. watch {formatDuration(video.averageWatchTime)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}