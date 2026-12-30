import { useState } from 'react'
import { Play } from 'lucide-react'
import VideoPlayer from '../../components/VideoPlayer'
import { INTRO_VIDEO } from '../../constant/constant'

// Poster with a play button. The player (and hls.js + the stream) is only created once play is pressed,
// so visitors who never watch download nothing from the video server.
export default function IntroVideo() {
    const [started, setStarted] = useState(false)
    const play = () => setStarted(true)

    return (
        <section aria-labelledby="intro-video-title" className="pb-6">
            <div className="mx-auto max-w-215 rounded-[22px] border border-slate-200 bg-white p-2 shadow-sm">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900">
                    {/* Stays underneath while the stream loads, so there's no black flash */}
                    <img {...INTRO_VIDEO.poster} sizes="(min-width: 860px) 844px, 100vw" alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                    {started ? (
                        <div className="relative h-full w-full">
                            <VideoPlayer url={INTRO_VIDEO.url} title={INTRO_VIDEO.title} />
                        </div>
                    ) : (
                        <button type="button" onClick={play} aria-label={`Play ${INTRO_VIDEO.title}`} className="group absolute inset-0 flex items-center justify-center">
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
                    <button type="button" onClick={play} disabled={started} className="rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800 disabled:opacity-60">
                        Watch Now
                    </button>
                </div>
            </div>
        </section>
    )
}
