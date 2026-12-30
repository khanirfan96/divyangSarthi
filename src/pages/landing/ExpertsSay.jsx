import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'
import Carousel from '../../components/Carousel'
import VideoPlayer from '../../components/VideoPlayer'
import { EXPERTS, EXPERTS_TITLE, EXPERT_PER_VIEW, EXPERT_THUMB_SIZES } from '../../constant/constant'
import SectionHeading from './SectionHeading'

export default function ExpertsSay() {
    const [videoPlaying, setVideoPlaying] = useState(false)
    return (
        <section aria-labelledby="experts-heading" className="mx-auto w-full max-w-330 pb-6">
            <SectionHeading id="experts-heading" center>{EXPERTS_TITLE}</SectionHeading>
            <div className="mt-8 rounded-[22px] border border-slate-200 bg-linear-to-br from-blue-50/80 via-white to-slate-50 px-4 py-6 shadow-sm sm:px-6">
                <Carousel items={EXPERTS} getKey={(expert) => expert.name} variant="footer" centered holdAutoplay={videoPlaying}
                    renderItem={(expert, _, { active, select }) => ( <ExpertCard expert={expert} active={active} onSelect={select} onPlayingChange={setVideoPlaying} />)}
                    perView={EXPERT_PER_VIEW} interval={5000} label="expert videos"
                />
            </div>
        </section>
    )
}

// Middle card: full size, plays its video in place. Side cards: faded, a click brings them to the middle.
function ExpertCard({ expert, active, onSelect, onPlayingChange }) {
    const videoRef = useRef(null)
    const [started, setStarted] = useState(false)

    // A card that leaves the middle stops its video; onPause then resets it to the thumbnail
    useEffect(() => { if (!active) videoRef.current?.pause() }, [active])

    const handlePause = () => {
        onPlayingChange(false)
        if (!active) setStarted(false)
    }

    return (
        // Side cards fade only their thumbnail: fading the whole card would drop the text below the 4.5:1 contrast minimum
        <article onClick={active ? undefined : onSelect} className={`group/card rounded-2xl border p-2 transition duration-500 ${active ? 'scale-100 border-blue-200 bg-blue-50/70 shadow-md' : 'scale-[0.92] cursor-pointer border-slate-100 bg-white'}`} >
            <div className={`relative aspect-4/5 overflow-hidden rounded-xl bg-slate-200 transition-opacity duration-500 ${active ? '' : 'opacity-50 group-hover/card:opacity-70'}`}>
                {started ? (
                    <VideoPlayer url={expert.video} title={`${expert.name} feedback`} poster={expert.thumbnail.src} videoRef={videoRef} onPlay={() => onPlayingChange(true)} onPause={handlePause} onEnded={handlePause} className="h-full w-full bg-black object-contain" />
                ) : (
                    <>
                        <img {...expert.thumbnail} sizes={EXPERT_THUMB_SIZES} alt={`${expert.name} feedback thumbnail`} loading="lazy" decoding="async" className="h-full w-full object-contain" />
                        <button type="button" onClick={(e) => { e.stopPropagation(); active ? setStarted(true) : onSelect() }}
                            tabIndex={active ? 0 : -1} aria-label={active ? `Play ${expert.name}'s feedback video` : `Show ${expert.name}`}
                            className="group absolute inset-0 flex items-center justify-center"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg ring-8 ring-white/25 transition group-hover:scale-105">
                                <Play size={18} className="ml-0.5 fill-slate-800 text-slate-800" aria-hidden="true" />
                            </span>
                        </button>
                    </>
                )}
            </div>
            <div className="px-1.5 pb-2 pt-3">
                <h3 className="text-sm font-semibold text-slate-900">{expert.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{expert.location}</p>
                <span className="mt-2 inline-block rounded bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-700">{expert.detail}</span>
            </div>
        </article>
    )
}
