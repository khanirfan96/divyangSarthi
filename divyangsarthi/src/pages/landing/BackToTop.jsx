import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

const RING_RADIUS = 20
const RING_LENGTH = 2 * Math.PI * RING_RADIUS
const SHOW_AFTER = 400 // px scrolled before the button appears

// Appears after 400px of scrolling; the blue ring fills with the scroll progress (full at the bottom)
export default function BackToTop() {
    const [scroll, setScroll] = useState({ y: 0, progress: 0 })
    useEffect(() => {
        const root = document.documentElement
        let pageHeight = 0
        let frame = 0

        // Runs once per animation frame at most; no layout reads besides scrollY
        const update = () => {
            frame = 0
            const y = window.scrollY
            const max = pageHeight - window.innerHeight
            const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
            // While hidden (and staying hidden) nothing on screen changes, so skip the re-render
            setScroll((prev) => (prev.y <= SHOW_AFTER && y <= SHOW_AFTER) || (prev.y === y && prev.progress === progress) ? prev : { y, progress })
        }
        const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }

        // The page height is read in ResizeObserver callbacks, which run after the browser's own layout,
        // so it never forces an extra reflow (reading it right after React renders did: ~75 ms on load).
        // The observer also fires once on start, which gives the first measurement.
        const observer = new ResizeObserver(() => { pageHeight = root.scrollHeight; schedule() })
        observer.observe(document.body)
        window.addEventListener('scroll', schedule, { passive: true })
        window.addEventListener('resize', schedule)
        return () => {
            cancelAnimationFrame(frame)
            observer.disconnect()
            window.removeEventListener('scroll', schedule)
            window.removeEventListener('resize', schedule)
        }
    }, [])
    if (scroll.y <= SHOW_AFTER) return null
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