import Modal from '../components/Modal'
import VideoPlayer from '../components/VideoPlayer'
import { formatNumber, formatDuration } from '../utils'
import Badge from '../components/Badge'

export default function VideoModal({ video, onClose }) {
  return (
    <Modal label={video.title} onClose={onClose}>
      <div className="aspect-video w-full shrink-0 bg-black">
        <VideoPlayer url={video.videoUrl} title={video.title} poster={video.thumbnail} />
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold leading-snug text-slate-900">{video.title}</h3>
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
          <Badge tone="indigo" size="md">{video.language}</Badge>
          <Badge tone="plain" size="md">{video.category}</Badge>
          <Badge tone="emerald" size="md">{formatNumber(video.views)} views</Badge>
          <Badge tone="amber" size="md">Avg. watch {formatDuration(video.averageWatchTime)}</Badge>
        </div>
      </div>
    </Modal>
  )
}