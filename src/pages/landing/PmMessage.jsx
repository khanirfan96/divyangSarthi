import { HEADER_LOGOS } from '../../constant/constant'

// Prime Minister's quote with photo
export default function PmMessage() {
    return (
        // px-4 / gap-4 keep the Hindi text and the photo off the screen edges and apart from each other on mobile
        <div className="flex items-center justify-center gap-4 mx-auto w-full max-w-330 px-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10" aria-labelledby="pm-banner-heading">
            <div className="pt-7" aria-label="Prime Minister's message to the Divyang community" tabIndex={0}>
                <h1 id="pm-banner-heading" className="sr-only"> प्रधानमंत्री संदेश </h1>
                <blockquote>
                    <h2 className="font-semibold text-[clamp(0.95rem,4vw,1.4rem)]">
                        “हमारे दिव्यांग भाई-बहनों के साथ हमने मिशन मोड में उनकी
                        कठिनाइयों को समझ करके माइक्रो लेवल पे उसको ऐड्रेस करने का
                        प्रयास किया है, और व्यवस्थाएं विकसित करने का प्रयास किया है,
                        ताकि वे गरिमा पूर्ण जीवन जी सकेँ और कम से कम किसी का सहारा
                        उनको लेना पड़े ....”
                    </h2>
                    <footer>
                        <p className="text-[18px] text-end font-semibold">– माननीय प्रधानमंत्री श्री नरेन्द्र मोदी जी</p>
                    </footer>
                </blockquote>
            </div>

            <div className="pm-banner-image" aria-label="Image of Prime Minister Narendra Modi addressing the Divyang community" >
                <img {...HEADER_LOGOS.pm} sizes="(min-width: 640px) 420px, 90vw" width="1224" height="1005" alt="Prime Minister Narendra Modi Image" loading="eager" decoding="async" tabIndex={0} className="w-full h-auto object-contain" />
            </div>
        </div>
    )
}
