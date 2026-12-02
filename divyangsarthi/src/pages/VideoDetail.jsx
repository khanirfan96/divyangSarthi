import { getRouteApi, Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import StatusPanel from '../components/StatusPanel'
import VideoPlayer from '../components/VideoPlayer'
import { useResource } from '../hooks/useResource'
import { fetchVideo, fetchWatchCounts } from '../api'
import { formatNumber } from '../components/utils'

const route = getRouteApi('/video/$id')

export default function VideoDetail() {
    const { id } = route.useParams()
    const video = useResource(() => fetchVideo(id), [id])
    const counts = useResource(() => fetchWatchCounts(), [])
    const v = video.data
    const views = counts.data?.get(id) ?? v?.views ?? null 
    const pending = counts.status === 'loading' && views === null

    return (
        <section className="mx-auto max-w-4xl space-y-5">
            <Link to="/videos" className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:underline">
                <ArrowLeft size={16} />Back to videos
            </Link>

            <StatusPanel status={video.status} error={video.error} onRetry={video.retry}>
                {v && (
                    <>
                        <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-lg">
                            {v.videoUrl ? <VideoPlayer key={id} url={v.videoUrl} title={v.title} poster={v.thumbnail} />
                                : <p className="grid h-full place-items-center text-sm text-slate-300">No playable video for this item.</p>}
                        </div>
                        <h1 className="text-2xl font-bold leading-snug text-slate-900">{v.title}</h1>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                            {v.language && <span className="rounded-full bg-indigo-50 px-2.5 py-1 capitalize text-indigo-700 ring-1 ring-indigo-100">{v.language}</span>}
                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 ring-1 ring-emerald-100">
                                {pending ? '…' : formatNumber(views)} views
                            </span>
                        </div>
                    </>
                )}
            </StatusPanel>
        </section>
    )
}