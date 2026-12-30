import InfoPage, { B, Eyebrow, JumpLink, Prose } from '../components/InfoPage'
import PhotoGallery from '../components/PhotoGallery'
import { ABOUT_FEATURES, ABOUT_PHOTO_SLIDES } from '../constant/constant'

// About -> Divyang-SARTHI
export default function AboutDivyangSarthi() {
    return (
        <InfoPage title="About Divyang-SARTHI">
            <section aria-labelledby="about-title" className="mt-10 sm:mt-16">
                <Eyebrow>About Divyang-SARTHI</Eyebrow>
                <h2 id="about-title" className="mt-2 text-3xl font-bold tracking-tight text-[#0f1a33] sm:text-4xl">
                    Inclusion is our <span className="text-[#2c5a8c]">first priority.</span>
                </h2>
                <Prose className="mt-5">
                    <p>
                        India has over <B>2.68 crore persons with disabilities</B>, many of them still lack access to structured support, inclusive
                        education, and professional guidance, especially in rural and underserved areas.
                    </p>
                    <p>
                        <B>Divyang-SARTHI</B> is a unique comprehensive and assistive learning ecosystem designed to support individuals
                        with <B>intellectual and developmental disabilities</B> across all stages of life through <B>personalized education plans</B> and <B>expert-developed
                        learning content</B>. The platform, available through a <B>web portal and mobile app</B>, serves <B>18 stakeholder groups</B> and
                        provides <B>all resources free of cost</B> to ensure that inclusive education is accessible to everyone.
                    </p>
                    <p>
                        By combining technology, data-driven insights, and expert collaboration, Divyang-SARTHI is a platform that ensures
                        a <B>user-friendly and cognitively accessible experience</B>, complemented by <B>AR/VR-enabled interactive educational tools</B> that
                        empower learners, support families and professionals, and promote <B>independent living, dignity, and meaningful participation</B>.
                    </p>
                </Prose>
                <JumpLink to="about-features">Explore our features</JumpLink>
            </section>

            <div className="mt-6">
                <PhotoGallery slides={ABOUT_PHOTO_SLIDES} label="Divyang-SARTHI community photos" photoAlt="About Divyang-SARTHI photo" />
            </div>

            <section id="about-features" aria-labelledby="about-features-title" className="mt-8 scroll-mt-20 rounded-2xl border border-slate-200 bg-[#edf2f9] p-4 sm:p-6">
                <h2 id="about-features-title" className="text-2xl font-bold tracking-tight text-[#0f1a33]">Support at every step</h2>
                {/* On phones the diagram keeps a readable 600px width and scrolls sideways (focusable, so the keyboard can scroll it too) */}
                <figure tabIndex={0} aria-label="Features diagram" className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
                    <img src={ABOUT_FEATURES.src} srcSet={ABOUT_FEATURES.srcSet} sizes="(min-width: 1088px) 960px, (min-width: 640px) 100vw, 600px" alt={ABOUT_FEATURES.alt}
                        width={ABOUT_FEATURES.width} height={ABOUT_FEATURES.height} loading="lazy" decoding="async" className="mx-auto h-auto w-full min-w-150 max-w-4xl"
                    />
                </figure>
            </section>
        </InfoPage>
    )
}
