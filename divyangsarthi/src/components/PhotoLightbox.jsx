import { useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Modal from './Modal'

const navButton = 'absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/85 p-2 text-slate-900 shadow transition hover:bg-white'

/**
 * Enlarged view of one photo, with previous/next (buttons and arrow keys).
 * A photo can be a part of a bigger image (a collage): { src, alt, sourceWidth, sourceHeight, left, top, width, height }
 * in the image's pixels; only that part is shown. For a whole image use left/top 0 and width/height = the image size.
 */
export default function PhotoLightbox({ photos, index, onIndexChange, onClose }) {
    const photo = photos[index]
    const count = photos.length

    useEffect(() => {
        if (count < 2) return
        const onKeyDown = (event) => {
            if (event.key === 'ArrowRight') onIndexChange((index + 1) % count)
            if (event.key === 'ArrowLeft') onIndexChange((index - 1 + count) % count)
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
    }, [index, count, onIndexChange])

    const ratio = photo.width / photo.height
    return (
        <Modal label={`Photo ${index + 1} of ${count}`} onClose={onClose} size="max-w-5xl">
            <div className="relative flex items-center justify-center bg-slate-950 px-12 py-10">
                {/* As wide as fits, but never taller than 75% of the screen */}
                <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: ratio, width: `min(100%, calc(75vh * ${ratio}))` }}>
                    <img src={photo.src} alt={photo.alt} draggable={false} className="absolute max-w-none"
                        style={{
                            width: `${(photo.sourceWidth / photo.width) * 100}%`,
                            height: `${(photo.sourceHeight / photo.height) * 100}%`,
                            left: `${(-photo.left / photo.width) * 100}%`,
                            top: `${(-photo.top / photo.height) * 100}%`,
                        }}
                    />
                </div>
                {count > 1 && (
                    <>
                        <button type="button" onClick={() => onIndexChange((index - 1 + count) % count)} aria-label="Previous photo" className={`${navButton} left-2`}>
                            <ChevronLeft size={22} aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => onIndexChange((index + 1) % count)} aria-label="Next photo" className={`${navButton} right-2`}>
                            <ChevronRight size={22} aria-hidden="true" />
                        </button>
                        <p className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-medium text-white/80" aria-live="polite">{index + 1} / {count}</p>
                    </>
                )}
            </div>
        </Modal>
    )
}
