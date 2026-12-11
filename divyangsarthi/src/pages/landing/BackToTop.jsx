import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

const RING_RADIUS = 20
const RING_LENGTH = 2 * Math.PI * RING_RADIUS

// Appears after 400px of scrolling; the blue ring fills with the scroll progress (full at the bottom)
export default function BackToTop() {
    const [scroll, setScroll] = useState({ y: 0, progress: 0 })
    useEffect(() => {
        let frame = 0
        const measure = () => {
            frame = 0
            const max = document.documentElement.scrollHeight - window.innerHeight
            const y = window.scrollY
            setScroll({ y, progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0 })
        }
        const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure) }
        measure()
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        return () => {
            cancelAnimationFrame(frame)
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
        }
    }, [])
    if (scroll.y <= 400) return null
    const percent = Math.round(scroll.progress * 100)
    return (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={`Back to top (${percent}% scrolled)`}
            className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-white text-blue-900 shadow-lg transition hover:bg-blue-50">
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r={RING_RADIUS} fill="none" strokeWidth="3" className="stroke-slate-200" />
                <circle cx="24" cy="24" r={RING_RADIUS} fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-blue-800" strokeDasharray={RING_LENGTH} strokeDashoffset={RING_LENGTH * (1 - scroll.progress)} />
            </svg>
            <ArrowUp className="relative h-5 w-5" aria-hidden="true" />
        </button>
    )
}
