import { useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { beginLoading, endLoading, getSnapshot, registerInstance, subscribe } from './loaderStore'
import { HEADER_LOGOS } from '../../constant/constant'

const LOGO = HEADER_LOGOS.divyangSarthi // { src, srcSet }: same file the header shows, so it is already cached

// One shared overlay (see loaderStore); only the owner instance draws it
function useSharedLoader(loading) {
    const [token] = useState(() => ({})) // this instance's identity, stable for its lifetime
    const shared = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

    useLayoutEffect(() => registerInstance(token), [token])

    useLayoutEffect(() => {
        if (!loading) return undefined
        beginLoading()
        return endLoading
    }, [loading])

    return { visible: shared.visible && shared.owner === token, loading: shared.loading, progress: shared.progress }
}

// Divyang SARTHI logo in the middle of the ring, with a band of light sweeping across it (the live site uses an
// 845 KiB GIF of the same effect; this reuses the header's logo file, already downloaded, plus CSS).
// The sweep is masked to the logo's shape, so only the letters shine.
const LOGO_MASK = {
    maskImage: `url(${LOGO.src})`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center',
    WebkitMaskImage: `url(${LOGO.src})`, WebkitMaskSize: 'contain', WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center',
}
function LoaderLogo() {
    return (
        <div className="absolute inset-[14%] flex items-center justify-center" aria-hidden="true">
            <div className="relative h-[65%] w-full">
                <img {...LOGO} sizes="130px" alt="" decoding="async" className="h-full w-full object-contain" />
                <span
                    className="absolute inset-0 bg-[linear-gradient(110deg,transparent_35%,rgb(255_255_255/0.85)_50%,transparent_65%)] bg-size-[250%_100%] motion-safe:animate-shine motion-reduce:hidden"
                    style={LOGO_MASK}
                />
            </div>
        </div>
    )
}

/**
 * Full-screen circular progress loader: a blurred overlay over the whole page (estimated progress: it creeps to 95%,
 * then completes when loading ends). Every caller shares one overlay; MainLayout hosts one for page changes and a page
 * can show it while its data loads with <Loading loading={isLoading} />.
 */
export default function Loading({ loading: loadingProp = true, message = '', ariaLabel = 'Loading content' }) {
    const { visible, loading, progress } = useSharedLoader(loadingProp)
    if (!visible) return null

    const percentage = loading ? progress : 100

    return (
        <div className="fixed inset-0 z-100 flex w-full items-center justify-center bg-slate-900/10 backdrop-blur-md" aria-busy={loading}>
            <div
                role="progressbar"
                aria-label={message || ariaLabel}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                aria-valuetext={loading ? `${percentage}% estimated; loading content` : 'Loading complete'}
                className="relative size-45 shrink-0 rounded-full bg-linear-145 from-white to-[#edf3fc] shadow-[0_8px_28px_rgb(25_48_82/0.12)]"
            >
                <svg className="absolute inset-0 h-full w-full -rotate-90 fill-none stroke-3" viewBox="0 0 100 100" aria-hidden="true">
                    <circle className="stroke-[#dce6f4]" cx="50" cy="50" r="46" />
                    <circle
                        className="stroke-[#285d9c] transition-[stroke-dashoffset] duration-160 ease-linear [stroke-linecap:round] motion-reduce:transition-none"
                        cx="50" cy="50" r="46"
                        pathLength="100"
                        strokeDasharray="100"
                        strokeDashoffset={100 - percentage}
                        opacity={percentage === 0 ? 0 : 1}
                    />
                </svg>
                <LoaderLogo />
            </div>
        </div>
    )
}
