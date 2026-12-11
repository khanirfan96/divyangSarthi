import GovHeader from './landing/GovHeader'
import InfoStrip from './landing/InfoStrip'
import PmMessage from './landing/PmMessage'
import BannerCarousel from './landing/BannerCarousel'
import StatsRow from './landing/StatsRow'
import KeyStakeholders from './landing/KeyStakeholders'
import WelcomeSection from './landing/WelcomeSection'
import IntroVideo from './landing/IntroVideo'
import MissionVision from './landing/MissionVision'
import HowItWorks from './landing/HowItWorks'
import ExpertsSay from './landing/ExpertsSay'
import CollaborationStats from './landing/CollaborationStats'
import SiteFooter from './landing/SiteFooter'
import BackToTop from './landing/BackToTop'

// Home page: each section lives in ./landing and loads its own data
export default function LandingPage() {
    return <section className="max-w-330 rounded-[22px] mx-auto flex flex-col gap-12 sm:px-6 lg:max-w-full lg:px-8">
        <GovHeader />
        <InfoStrip />
        <PmMessage />
        <BannerCarousel />
        <StatsRow />
        <KeyStakeholders />
        <WelcomeSection />
        <IntroVideo />
        <MissionVision />
        <HowItWorks />
        <ExpertsSay />
        <CollaborationStats />
        <SiteFooter />
        <BackToTop />
    </section>
}
