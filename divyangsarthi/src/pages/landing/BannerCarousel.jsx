import Carousel from '../../components/Carousel'
import { BANNER_IMAGES, BANNER_SIZES } from '../../constant/constant'

export default function BannerCarousel() {
    return (
        <Carousel className="mx-auto w-full max-w-330" items={BANNER_IMAGES} getKey={(image) => image.src} label="banners"
            renderItem={(image, index) => (
                // First banner is the LCP image: fetch it first. The rest wait until they're needed.
                <img {...image} sizes={BANNER_SIZES} width="1440" height="600" alt={`Banner ${index + 1}`}
                    loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'low'} decoding="async" className="block h-auto w-full" />
            )}
        />
    )
}
