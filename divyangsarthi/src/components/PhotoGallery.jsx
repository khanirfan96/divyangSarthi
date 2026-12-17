import { useCallback, useMemo, useState } from 'react'
import { Camera } from 'lucide-react'
import Carousel from './Carousel'
import PhotoLightbox from './PhotoLightbox'

/**
 * White card with a photo carousel; selecting a photo enlarges it (PhotoLightbox).
 *  slides  [{ name, src, srcSet, full, width, height, photos: [{ left, top, width, height }] }]
 *          (built with gallerySlide in constant.js). A slide can be a collage: the photo under the pointer is enlarged.
 *  label   accessible name of the carousel; photos get the alt text `${photoAlt} ${n}`
 *  Icon    small icon in the top-left corner of the card
 */
export default function PhotoGallery({ slides, label, photoAlt, Icon = Camera }) {
    const [zoomed, setZoomed] = useState(null) // index in photos, or null
    const closeZoom = useCallback(() => setZoomed(null), [])

    // Every photo of every slide, in order, as the lightbox expects them
    const photos = useMemo(() => slides.flatMap((slide, slideIndex) => slide.photos.map((photo) => ({
        ...photo, slideIndex, src: slide.full, sourceWidth: slide.width, sourceHeight: slide.height,
    }))).map((photo, i) => ({ ...photo, alt: `${photoAlt} ${i + 1}` })), [slides, photoAlt])

    // Enlarge the photo under the pointer; from the keyboard (no pointer position) the first photo of the slide
    const openPhoto = (slideIndex, event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        const x = event.detail === 0 ? 0 : ((event.clientX - rect.left) / rect.width) * slides[slideIndex].width
        let found = photos.findIndex((p) => p.slideIndex === slideIndex)
        photos.forEach((p, i) => { if (p.slideIndex === slideIndex && x >= p.left) found = i })
        setZoomed(found)
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between text-slate-500">
                <Icon size={17} aria-hidden="true" />
                <span className="text-xs">Select a photo to enlarge</span>
            </div>
            <Carousel items={slides} getKey={(slide) => slide.name} variant="footer" interval={6000} holdAutoplay={zoomed !== null} label={label}
                renderItem={(slide, slideIndex, { active }) => (
                    <button type="button" tabIndex={active ? 0 : -1} aria-label={`Enlarge photo from slide ${slideIndex + 1}`}
                        onClick={(event) => openPhoto(slideIndex, event)}
                        className="block w-full cursor-zoom-in overflow-hidden rounded-lg bg-slate-100" style={{ aspectRatio: `${slide.width} / ${slide.height}` }}
                    >
                        <img src={slide.src} srcSet={slide.srcSet} sizes="(min-width: 1088px) 1000px, 100vw" alt="" width={slide.width} height={slide.height}
                            loading={slideIndex === 0 ? 'eager' : 'lazy'} decoding="async" className="h-full w-full object-cover"
                        />
                    </button>
                )}
            />
            {zoomed !== null && <PhotoLightbox photos={photos} index={zoomed} onIndexChange={setZoomed} onClose={closeZoom} />}
        </div>
    )
}
