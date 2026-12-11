import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import VideoPlayer from '../../components/VideoPlayer'
import { INTRO_VIDEO } from '../../constant/constant'

// Poster with a play button; the video starts in place when it is pressed
export default function IntroVideo() {
    const videoRef = useRef(null)
    const [started, setStarted] = useState(false)
    const play = () => { setStarted(true),  videoRef.current?.play().catch(() => { }) }

    return (
        <section aria-labelledby="intro-video-title" className="pb-6">
            <div className="mx-auto max-w-215 rounded-[22px] border border-slate-200 bg-white p-2 shadow-sm">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900">
                    <VideoPlayer url={INTRO_VIDEO.url} poster={INTRO_VIDEO.poster.src} title={INTRO_VIDEO.title} videoRef={videoRef} autoPlay={false} controls={started} onPlay={() => setStarted(true)} />
                    {!started && (
                        <button type="button" onClick={play} aria-label={`Play ${INTRO_VIDEO.title}`} className="group absolute inset-0 flex items-center justify-center">
                            {INTRO_VIDEO.poster && <img {...INTRO_VIDEO.poster} sizes="(min-width: 860px) 844px, 100vw" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
                            <span className="absolute h-24 w-24 animate-ping rounded-full bg-white/30" aria-hidden="true" />
                            <span className="relative flex h-17 w-17 items-center justify-center rounded-full bg-white shadow-lg transition group-hover:scale-105">
                                <Play size={26} className="ml-1 fill-blue-900 text-blue-900" aria-hidden="true" />
                            </span>
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3">
                    <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-900" aria-hidden="true">i</span>
                        <h2 id="intro-video-title" className="text-sm font-semibold text-slate-800 sm:text-[15px]">{INTRO_VIDEO.title}</h2>
                    </div>
                    <button type="button" onClick={play} className="rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
                        Watch Now
                    </button>
                </div>
            </div>
        </section>
    )
}
