import { useEffect, useState } from 'react'
import { ArrowRight, Check, Eye, Play, Share2 } from 'lucide-react'
import Thumbnail from './Thumbnail'
import { formatNumber } from '../utils'

export function YouTubeIcon({ size = 18 }) {
    return (
        <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
            <path fill="#ff0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.121 2.136c1.872.505 9.377.505 9.377.505s7.505 0 9.376-.505a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814Z" />
            <path fill="#fff" d="m9.545 15.568 6.273-3.568-6.273-3.568Z" />
        </svg>
    )
}

// Native share sheet where there is one (phones), otherwise copy the link; shows a tick for 2s after copying
function ShareButton({ title, url, small }) {
    const [copied, setCopied] = useState(false)
    useEffect(() => {
        if (!copied) return undefined
        const timer = setTimeout(() => setCopied(false), 2000)
        return () => clearTimeout(timer)
    }, [copied])

    const share = async (event) => {
        event.stopPropagation()
        try {
            if (navigator.share) await navigator.share({ title, url })
            else { await navigator.clipboard.writeText(url); setCopied(true) }
        } catch { /* share sheet closed */ }
    }

    return (
        <button type="button" onClick={share} aria-label={copied ? 'Link copied' : `Share ${title}`} title={copied ? 'Link copied' : 'Share'}
            className={`absolute right-1.5 top-1.5 z-10 grid place-items-center rounded-full bg-white/90 text-slate-700 shadow-sm transition hover:bg-white ${small ? 'h-6 w-6' : 'h-8 w-8'}`}
        >
            {copied ? <Check size={small ? 12 : 15} className="text-emerald-600" aria-hidden="true" /> : <Share2 size={small ? 12 : 15} aria-hidden="true" />}
        </button>
    )
}

/**
 * One learning video. The picture or "Watch content" opens it (onOpen); the red icon opens YouTube.
 *  video      { id, title, thumbnail, youtubeUrl, isNew, views }
 *  shareUrl   link that opens this video on the Resource Hub
 *  compact    small card for the "Top performing" grid
 */
export default function VideoCard({ video, onOpen, shareUrl, compact = false }) {
    const open = () => onOpen(video)
    const views = formatNumber(video.views)

    return (
        <article className={`group flex h-full flex-col overflow-hidden border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${compact ? 'rounded-lg' : 'rounded-xl'}`}>
            <div className="relative">
                <button type="button" onClick={open} className="block w-full text-left" aria-label={`Play ${video.title}, ${views} views`}>
                    <Thumbnail src={video.thumbnail} title={video.title} className="aspect-video" letterClassName={compact ? 'text-xl text-indigo-300' : 'text-4xl text-indigo-300'}
                        imgClassName="transition duration-300 group-hover:scale-105"
                    >
                        <span className="absolute inset-0 bg-linear-to-t from-black/35 via-transparent to-transparent" aria-hidden="true" />
                        <span className={`absolute flex items-center justify-between ${compact ? 'inset-x-1.5 bottom-1.5' : 'inset-x-2.5 bottom-2.5'}`} aria-hidden="true">
                            <span className={`grid place-items-center rounded-full bg-white text-[#0f1a33] shadow ${compact ? 'h-5 w-5' : 'h-8 w-8'}`}>
                                <Play size={compact ? 9 : 14} fill="currentColor" className="ml-px" />
                            </span>
                            <span className={`inline-flex items-center gap-1 rounded-full bg-[#0f1a33]/85 font-semibold text-white ${compact ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 py-1 text-[11px]'}`}>
                                <Eye size={compact ? 9 : 12} />{views}
                            </span>
                        </span>
                    </Thumbnail>
                </button>
                {video.isNew && (
                    <span className={`absolute left-1.5 top-1.5 rounded-full bg-orange-500 font-bold uppercase tracking-wide text-white ${compact ? 'px-1.5 py-0.5 text-[8px]' : 'px-2 py-0.5 text-[10px]'}`}>New</span>
                )}
                <ShareButton title={video.title} url={shareUrl} small={compact} />
            </div>

            {!compact && <h3 className="line-clamp-2 px-3 pt-3 text-sm font-semibold leading-snug text-slate-900">{video.title}</h3>}

            <div className={`mt-auto flex items-center justify-between gap-1 ${compact ? 'px-1.5 py-1.5' : 'px-3 pb-3 pt-2'}`}>
                <button type="button" onClick={open} aria-label={`Watch ${video.title}`}
                    className={`inline-flex min-w-0 items-center gap-1 font-medium text-blue-700 hover:underline ${compact ? 'text-[10px]' : 'text-xs'}`}
                >
                    <span className="truncate">Watch content</span><ArrowRight size={compact ? 11 : 14} className="shrink-0" aria-hidden="true" />
                </button>
                {video.youtubeUrl && (
                    <a href={video.youtubeUrl} target="_blank" rel="noopener noreferrer" title="Watch on YouTube"
                        aria-label={`Watch ${video.title} on YouTube (opens in a new tab)`} className="shrink-0 rounded p-0.5 transition hover:bg-red-50"
                    >
                        <YouTubeIcon size={compact ? 14 : 18} />
                    </a>
                )}
            </div>
        </article>
    )
}
