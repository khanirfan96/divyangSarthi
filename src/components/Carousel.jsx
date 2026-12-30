import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

// Below md, footer carousels show at most this many dots (a window that follows the current page); md and up show all
const MAX_MOBILE_DOTS = 5

// Picks how many slides are visible from a { minWidth: count } map, e.g. { 0: 1, 768: 3, 1024: 5 }
function resolvePerView(perView) {
    if (typeof perView === 'number') return perView
    const width = typeof window === 'undefined' ? Infinity : window.innerWidth
    return Object.entries(perView)
        .map(([minWidth, count]) => [Number(minWidth), count])
        .sort((a, b) => a[0] - b[0])
        .reduce((visible, [minWidth, count]) => (width >= minWidth ? count : visible), 1)
}

// Re-renders on resize; the visible count itself is derived, so a new perView prop applies immediately
function usePerView(perView) {
    const [, setWidth] = useState(() => (typeof window === 'undefined' ? 0 : window.innerWidth))
    const responsive = typeof perView !== 'number'
    useEffect(() => {
        if (!responsive) return
        const onResize = () => setWidth(window.innerWidth)
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [responsive])
    return resolvePerView(perView)
}

// True while the element is (partly) on screen and the browser tab is visible.
// Autoplay waits otherwise, so off-screen carousels don't keep re-rendering.
function useSeen(ref) {
    const [onScreen, setOnScreen] = useState(true)
    const [tabVisible, setTabVisible] = useState(() => typeof document === 'undefined' || !document.hidden)
    useEffect(() => {
        const element = ref.current
        if (!element || typeof IntersectionObserver === 'undefined') return
        const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
        observer.observe(element)
        return () => observer.disconnect()
    }, [ref])
    useEffect(() => {
        const onChange = () => setTabVisible(!document.hidden)
        document.addEventListener('visibilitychange', onChange)
        return () => document.removeEventListener('visibilitychange', onChange)
    }, [])
    return onScreen && tabVisible
}

/**
 * Reusable slider.
 *  items       array of slides
 *  renderItem  (item, index, { active, select }) => node
 *              active: the slide is in view (centered mode: it is the middle slide)
 *              select: moves the carousel to this slide
 *  getKey      (item, index) => key
 *  perView     number, or responsive map { minWidth: count }
 *  interval    autoplay delay in ms (0 turns autoplay off)
 *  variant     'overlay' -> arrows and dots on top of the slide (banners)
 *              'footer'  -> dots, pause, prev and next below the slides (card rows)
 *  centered    moves one slide at a time and keeps the current slide in the middle,
 *              wrapping around so there are always neighbours on both sides
 *  holdAutoplay  stops autoplay while true (e.g. while a video in a slide is playing)
 *  label       accessible name used in button labels
 */
export default function Carousel({ items, renderItem, getKey = (_, index) => index, perView = 1, interval = 4000, variant = 'overlay',
    centered = false, holdAutoplay = false, label = 'slides', className = '', }) {
    const visible = Math.max(1, Math.min(usePerView(perView), items.length))
    const pages = centered ? items.length : Math.max(1, Math.ceil(items.length / visible))
    const [rawPage, setPage] = useState(0)
    // Users who ask the OS for reduced motion start paused (they can still press Play)
    const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    const rootRef = useRef(null)
    const seen = useSeen(rootRef)
    // Clamped during render, so the page stays valid when a resize reduces the page count
    const page = Math.min(rawPage, pages - 1)

    const next = useCallback(() => setPage((p) => (Math.min(p, pages - 1) + 1) % pages), [pages])
    const previous = useCallback(() => setPage((p) => (Math.min(p, pages - 1) - 1 + pages) % pages), [pages])

    useEffect(() => {
        if (paused || holdAutoplay || !seen || !interval || pages < 2) return
        const timer = setInterval(next, interval)
        return () => clearInterval(timer)
    }, [paused, holdAutoplay, seen, interval, pages, next])

    // The last page lines up with the end, so it never shows empty space
    const start = Math.max(0, Math.min(page * visible, items.length - visible))
    const offset = (start * 100) / visible
    const isFooter = variant === 'footer'

    // Footer dots on phones: only the window of MAX_MOBILE_DOTS around the current page is shown
    const windowStart = Math.max(0, Math.min(page - Math.floor(MAX_MOBILE_DOTS / 2), pages - MAX_MOBILE_DOTS))
    const inMobileWindow = (i) => i >= windowStart && i < windowStart + MAX_MOBILE_DOTS

    // Each dot is a 24x24px button (minimum touch target, WCAG 2.5.8) with the visible dot drawn inside it
    const dots = Array.from({ length: pages }, (_, i) => (
        <button key={i} type="button" onClick={() => setPage(i)} aria-label={`Go to ${label} ${i + 1}`} aria-current={page === i}
            className={`${isFooter && !inMobileWindow(i) ? 'hidden md:flex' : 'flex'} h-6 min-w-6 shrink-0 items-center justify-center`}
        >
            <span aria-hidden="true" className={isFooter ? `h-2.5 rounded-full transition-all ${page === i ? 'w-7 bg-blue-800' : 'w-2.5 bg-slate-300'}`
                : `h-2.5 rounded-full transition-all ${page === i ? 'w-7 bg-white' : 'w-2.5 bg-white/60'}`} />
        </button>
    ))

    const footerButton = 'flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-800'
    const overlayButton = 'absolute top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow hover:bg-white'
    const canPause = interval > 0 && pages > 1

    // Moving content needs a pause control (WCAG 2.2.2)
    const pauseButton = (className, size) => (
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? `Play ${label}` : `Pause ${label}`} className={className}>
            {paused ? <Play size={size} /> : <Pause size={size} />}
        </button>
    )

    return (
        <div ref={rootRef} className={className} role="region" aria-roledescription="carousel" aria-label={label}>
            <div className={isFooter ? '-mx-2 overflow-hidden' : 'relative overflow-hidden rounded-3xl'}>
                {centered ? (
                    // The slides around the current one, wrapping at both ends; keys follow the
                    // items, so a slide that moves to another position keeps its DOM and state
                    <ul className="flex items-center">
                        {Array.from({ length: visible }, (_, slot) => {
                            const index = (page + slot - Math.floor(visible / 2) + items.length) % items.length
                            const item = items[index]
                            return (
                                <li key={getKey(item, index)} className={`shrink-0 ${isFooter ? 'px-2' : ''}`} style={{ width: `${100 / visible}%` }}>
                                    {renderItem(item, index, { active: index === page, select: () => setPage(index) })}
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <ul className="flex transition-transform duration-700 ease-in-out motion-reduce:transition-none" style={{ transform: `translateX(-${offset}%)` }}>
                        {items.map((item, index) => (
                            <li key={getKey(item, index)} className={`shrink-0 ${isFooter ? 'px-2' : ''}`} style={{ width: `${100 / visible}%` }}>
                                {renderItem(item, index, { active: index >= start && index < start + visible, select: () => setPage(Math.floor(index / visible)) })}
                            </li>
                        ))}
                    </ul>
                )}

                {!isFooter && pages > 1 && (
                    <>
                        <button type="button" onClick={previous} aria-label={`Previous ${label}`} className={`${overlayButton} left-4`}>
                            <ChevronLeft size={24} />
                        </button>
                        <button type="button" onClick={next} aria-label={`Next ${label}`} className={`${overlayButton} right-4`}>
                            <ChevronRight size={24} />
                        </button>
                        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2">{dots}</div>
                        {canPause && pauseButton('absolute bottom-3 right-4 rounded-full bg-white/80 p-2 shadow hover:bg-white', 16)}
                    </>
                )}
            </div>

            {isFooter && pages > 1 && (
                <div className="mt-8 flex items-center justify-between gap-3">
                    <div className="flex min-w-0 flex-wrap items-center">{dots}</div>
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        {canPause && pauseButton(`${footerButton} bg-slate-100 hover:bg-slate-200`, 16)}
                        <button type="button" onClick={previous} aria-label={`Previous ${label}`} className={`${footerButton} bg-white hover:bg-slate-50`}>
                            <ArrowLeft size={18} />
                        </button>
                        <button type="button" onClick={next} aria-label={`Next ${label}`} className={`${footerButton} bg-white hover:bg-slate-50`}>
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
