import Modal from '../components/Modal'
import VideoPlayer from '../components/VideoPlayer'
import { formatNumber, formatDuration } from '../components/utils'

export default function VideoModal({ video, onClose }) {
  return (
    <Modal label={video.title} onClose={onClose}>
      <div className="aspect-video w-full shrink-0 bg-black">
        <VideoPlayer url={video.videoUrl} title={video.title} poster={video.thumbnail} />
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold leading-snug text-slate-900">{video.title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-700 ring-1 ring-indigo-100">{video.language}</span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">{video.category}</span>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 ring-1 ring-emerald-100">{formatNumber(video.views)} views</span>
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700 ring-1 ring-amber-100">Avg. watch {formatDuration(video.averageWatchTime)}</span>
        </div>
      </div>
    </Modal>
  )
}