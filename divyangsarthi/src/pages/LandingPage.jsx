import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Play, Search } from 'lucide-react'
import { normalizeStateCards } from '../impact/normalize'
import { BANNER_IMAGES, COLLABORATION_TITLE, STATE_CARD_PER_VIEW, STATE_LOGOS, STATE_METRICS, EXPERTS, EXPERTS_TITLE, EXPERT_PER_VIEW, HOW_IT_WORKS, INTRO_VIDEO, LANDING_STATS, MISSION_VISION, STAKEHOLDERS, STAKEHOLDER_PER_VIEW, WELCOME_AUDIENCES, WELCOME_CONTENT } from '../constant/constant'
import Carousel from '../components/Carousel'
import VideoPlayer from '../components/VideoPlayer'
import { useDashboard } from '../context/dashboardContext'

function StatsRow() {
    const { summary } = useDashboard()
    const loading = summary.status === 'loading'
    const error = summary.status === 'error'
    const data = summary.data?.data ?? null

    const display = (getValue) => {
        const value = data ? Number(getValue(data)) : NaN
        return Number.isFinite(value) ? value : '—'
    }

    return (
        <div className="grid grid-cols-1 mx-auto w-full max-w-330 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5" aria-busy={loading}>
            {error && <p className="sr-only" role="status">Could not load platform statistics.</p>}
            {LANDING_STATS.map(({ key, label, Icon, accent, iconBg, tint, getValue }) => (
                <div key={key} className={`relative flex items-center gap-3 overflow-hidden rounded-2xl border border-slate-200 bg-linear-to-br from-white ${tint} px-5 py-6 shadow-sm`}>
                    <span className={`absolute left-6 right-6 top-0 h-0.75 rounded-b ${accent}`} aria-hidden="true" />
                    <span className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
                        <Icon size={24} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                        {loading ? <span className="my-1.5 block h-7 w-20 animate-pulse rounded bg-slate-200" aria-hidden="true" />
                            : <p className="text-[clamp(1.4rem,2.4vw,2rem)] font-bold leading-tight text-slate-900">{display(getValue)}</p>}
                        <p className="text-sm text-slate-600">{label}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}

function StakeholderCard({ stakeholder: s }) {
    return (
        <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.title} className="group flex h-48 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex flex-1 items-center justify-center">
                <img src={s.logo} alt={`${s.title} logo`} loading="lazy" className="max-h-24 max-w-[70%] object-contain" />
            </div>
            <div className="flex items-center justify-between text-sm font-semibold text-slate-800">
                <span>{s.name}</span>
                <ArrowUpRight size={16} className="text-slate-500 transition group-hover:text-slate-900" aria-hidden="true" />
            </div>
        </a>
    )
}

function KeyStakeholders() {
    return (
        <section aria-labelledby="stakeholders-heading" className="space-y-8 mx-auto w-full max-w-330">
            <h2 id="stakeholders-heading" className="text-[clamp(1.5rem,2.5vw,2rem)] font-bold text-slate-900">Key Stakeholders</h2>
            <Carousel items={STAKEHOLDERS} getKey={(s) => s.name} renderItem={(s) => <StakeholderCard stakeholder={s} />} perView={STAKEHOLDER_PER_VIEW} variant="footer" label="stakeholders" />
        </section>
    )
}


export default function LandingPage() {
    return <section className="max-w-330 rounded-[22px] mx-auto flex flex-col gap-12 sm:px-6 lg:max-w-full lg:px-8">
        <div className="flex flex-col justify-between mx-2 my-4 sm:flex-row sm:items-end">
            <div className="flex flex-col items-center sm:flex-row sm:gap-4">
                <img className="h-22 w-15" src="https://divyangsarthi.in/assets/ashoka-chakra-D3JyIrez.webp" alt="Ashoka" />
                <div className="flex flex-col justify-center gap-1 leading-tight mt-3"><span>Government of India</span><strong>Ministry of Electronics and Information Technology</strong></div>
            </div>
            <div>
                <img className="h-22 w-50" src="https://d3f1x00603sllf.cloudfront.net/portal-content/logos/Divyang-Sarthi-Blue-Logo.webp" alt="Logo" />
            </div>
            <div>
                <img className="h-22 w-50" src="https://d3f1x00603sllf.cloudfront.net/portal-content/logos/manuu_logo.webp" alt="Mannu-Logo" />
            </div>
        </div>

        <div className="border-t-2! border-t-(--night-border,oklch(93.2%_0.032_255.585))! mx-auto w-full max-w-330 rounded-[22px] py-1.5 bg-(--night-surface,#f1f6fcf5)">
            <p className="text-[14px] mx-auto max-w-247.5 block text-center font-extrabold text-(--night-text,var(--color-primary))">Divyang-SARTHI is a technology-driven platform, developed using AR, VR and digital tools available free of cost to support assessment, learning, and independent living for persons with
                <span className="text-(--night-text,var(--color-primary)) underline gap-0.5"> intellectual and developmental disabilities. </span>
                For more details <a class="header-content-link" href="/content">Explore free Resource</a>
            </p>
        </div>

        <div className="flex items-center justify-center mx-auto w-full max-w-330 sm:px-6 sm:py-8 lg:px-8 lg:py-10" aria-labelledby="pm-banner-heading">
            <div className="pt-7" aria-label="Prime Minister's message to the Divyang community" tabIndex={0}>
                <h1 id="pm-banner-heading" className="sr-only">
                    प्रधानमंत्री संदेश
                </h1>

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
                <img src="https://d3f1x00603sllf.cloudfront.net/portal-content/banner/PM-Image.webp" alt="Prime Minister Narendra Modi Image" width={450} height={450} loading="eager" decoding="async" tabIndex={0} className="h-auto max-w-full object-contain"
                />
            </div>
        </div>

        <Carousel className="mx-auto w-full max-w-330" items={BANNER_IMAGES} getKey={(image) => image} renderItem={(image, index) => <img src={image} alt={`Banner ${index + 1}`} className="block h-auto w-full" />} label="banners" />

        <StatsRow />

        <div className="border-y border-slate-200 bg-slate-50 px-4 py-12 sm:-mx-6 sm:px-6">
            <KeyStakeholders />
        </div>

        <WelcomeSection />

        <IntroVideo />

        <MissionVision />

        <HowItWorks />

        <ExpertsSay />

        <CollaborationStats />
    </section>
}

const formatCount = (value) => Number(value || 0).toLocaleString('en-IN')

function CollaborationStats() {
    const { stateSummary } = useDashboard()
    const [query, setQuery] = useState('')

    const states = useMemo(() => (stateSummary.data ? normalizeStateCards(stateSummary.data) : []), [stateSummary.data])
    const search = query.trim().toLowerCase()
    const filtered = useMemo(() => (search ? states.filter((s) => s.name.toLowerCase().includes(search)) : states), [states, search])

    return (
        <section aria-labelledby="collab-heading" className="mx-auto w-full max-w-330 pb-6">
            <div className="text-center">
                <h2 id="collab-heading" className="text-[clamp(1.5rem,2.5vw,2rem)] font-bold text-slate-900">{COLLABORATION_TITLE}</h2>
                <span className="mx-auto mt-3 block h-0.5 w-12 rounded-full bg-blue-800" aria-hidden="true" />
            </div>

            <div className="relative mx-auto mt-6 max-w-md">
                <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter state name..."
                    aria-label="Search states"
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
                />
            </div>

            <div className="mt-6" aria-live="polite">
                {stateSummary.status === 'loading' && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
                        {Array.from({ length: 3 }, (_, i) => <div key={i} className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-100" />)}
                    </div>
                )}

                {stateSummary.status === 'error' && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
                        <p>Could not load state statistics.</p>
                        <button type="button" onClick={stateSummary.retry} className="mt-3 rounded-lg bg-blue-800 px-4 py-2 font-semibold text-white hover:bg-blue-900">Try again</button>
                    </div>
                )}

                {stateSummary.status === 'success' && (filtered.length ? (
                    <Carousel
                        key={search} // a new search starts from the first page
                        items={filtered}
                        getKey={(s) => s.id}
                        renderItem={(s) => <StateCard state={s} />}
                        perView={STATE_CARD_PER_VIEW}
                        variant="footer"
                        label="states"
                    />
                ) : (
                    <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">No state matches "{query.trim()}".</p>
                ))}
            </div>
        </section>
    )
}

function StateCard({ state }) {
    const logo = STATE_LOGOS[state.id] ?? STATE_LOGOS.india
    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <header className="flex items-center gap-3 border-b border-slate-200 bg-linear-to-r from-blue-50/70 to-slate-50 px-4 py-4">
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
                    <img src={logo} alt={`${state.name} emblem`} loading="lazy" className="max-h-full max-w-full object-contain" />
                </span>
                <h3 className="truncate font-semibold text-slate-900">{state.name}</h3>
            </header>
            <dl className="grid grid-cols-2 gap-2.5 p-4">
                {STATE_METRICS.map(({ key, label, Icon, tone }) => (
                    <div key={key} className={`flex flex-col-reverse rounded-xl border bg-linear-to-br px-3 py-3 ${tone}`}>
                        <dt className="mt-1 text-xs text-slate-600">{label}</dt>
                        <dd className="flex items-center justify-between">
                            <span className="text-lg font-bold text-slate-900">{formatCount(state[key])}</span>
                            <Icon size={15} aria-hidden="true" />
                        </dd>
                    </div>
                ))}
            </dl>
        </article>
    )
}

function ExpertsSay() {
    const [videoPlaying, setVideoPlaying] = useState(false)
    return (
        <section aria-labelledby="experts-heading" className="mx-auto w-full max-w-330 pb-6">
            <h2 id="experts-heading" className="text-center text-[clamp(1.5rem,2.5vw,2rem)] font-bold text-slate-900">{EXPERTS_TITLE}</h2>
            <div className="mt-8 rounded-[22px] border border-slate-200 bg-linear-to-br from-blue-50/80 via-white to-slate-50 px-4 py-6 shadow-sm sm:px-6">
                <Carousel
                    items={EXPERTS}
                    getKey={(expert) => expert.name}
                    renderItem={(expert, _, { active, select }) => (
                        <ExpertCard expert={expert} active={active} onSelect={select} onPlayingChange={setVideoPlaying} />
                    )}
                    perView={EXPERT_PER_VIEW}
                    variant="footer"
                    centered
                    holdAutoplay={videoPlaying}
                    interval={5000}
                    label="expert videos"
                />
            </div>
        </section>
    )
}

// Middle card: full size, plays its video in place. Side cards: faded, a click brings them to the middle.
function ExpertCard({ expert, active, onSelect, onPlayingChange }) {
    const videoRef = useRef(null)
    const [started, setStarted] = useState(false)

    // A card that leaves the middle stops its video; onPause then resets it to the thumbnail
    useEffect(() => { if (!active) videoRef.current?.pause() }, [active])

    const handlePause = () => {
        onPlayingChange(false)
        if (!active) setStarted(false)
    }

    return (
        <article
            onClick={active ? undefined : onSelect}
            className={`rounded-2xl border p-2 transition duration-500 ${active
                ? 'scale-100 border-blue-200 bg-blue-50/70 opacity-100 shadow-md'
                : 'scale-[0.92] cursor-pointer border-slate-100 bg-white opacity-50 hover:opacity-70'}`}
        >
            <div className="relative aspect-4/5 overflow-hidden rounded-xl bg-slate-200">
                {started ? (
                    <VideoPlayer
                        url={expert.video}
                        title={`${expert.name} feedback`}
                        poster={expert.thumbnail}
                        videoRef={videoRef}
                        onPlay={() => onPlayingChange(true)}
                        onPause={handlePause}
                        onEnded={handlePause}
                        className="h-full w-full bg-black object-contain"
                    />
                ) : (
                    <>
                        <img src={expert.thumbnail} alt={`${expert.name} feedback thumbnail`} loading="lazy" className="h-full w-full object-contain" />
                        <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); active ? setStarted(true) : onSelect() }}
                            tabIndex={active ? 0 : -1}
                            aria-label={active ? `Play ${expert.name}'s feedback video` : `Show ${expert.name}`}
                            className="group absolute inset-0 flex items-center justify-center"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg ring-8 ring-white/25 transition group-hover:scale-105">
                                <Play size={18} className="ml-0.5 fill-slate-800 text-slate-800" aria-hidden="true" />
                            </span>
                        </button>
                    </>
                )}
            </div>
            <div className="px-1.5 pb-2 pt-3">
                <h3 className="text-sm font-semibold text-slate-900">{expert.name}</h3>
                <p className="mt-1 text-xs text-slate-600">{expert.location}</p>
                <span className="mt-2 inline-block rounded bg-slate-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-slate-700">{expert.detail}</span>
            </div>
        </article>
    )
}

function HowItWorks() {
    const { eyebrow, title, background, image, steps } = HOW_IT_WORKS
    return (
        <section aria-labelledby="how-it-works-heading" style={{ backgroundImage: `url(${background})` }}
            className=" border-y border-slate-200 bg-sky-50 bg-cover bg-center bg-no-repeat sm:-mx-6 sm:py-10" >
            <div className="mx-72 rounded-3xl border border-slate-200 bg-white/90 px-4 py-8 shadow-sm backdrop-blur-sm sm:px-8 sm:py-9">
                <div className="text-center">
                    <span className="inline-block rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-600">{eyebrow}</span>
                    <h2 id="how-it-works-heading" className="mt-3 text-[clamp(1.4rem,2.6vw,1.75rem)] font-bold text-slate-900">{title}</h2>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
                    <ol className="space-y-3.5">
                        {steps.map((step, index) => (
                            <li key={step.title} className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${step.badge}`} aria-hidden="true">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{step.title}</h3>
                                    <p className="mt-2 text-sm leading-[1.75] text-slate-700">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-linear-to-br from-violet-50/70 via-white to-sky-50/60 p-6">
                        <img src={image} alt={`Process: ${steps.map((s, i) => `${i + 1}. ${s.title}`).join(', ')}`} loading="lazy" className="w-full max-w-sm" />
                    </div>
                </div>
            </div>
        </section>
    )
}

function MissionVision() {
    return (
        <section aria-label="Mission and vision" className="mx-auto w-full max-w-330 grid grid-cols-1 gap-5 pb-6 md:grid-cols-2">
            {MISSION_VISION.map(({ key, title, Icon, accent, iconBg, text }) => (
                <article
                    key={key}
                    aria-labelledby={`${key}-heading`}
                    className={`relative rounded-[20px] border border-slate-200 bg-white px-6 py-7 shadow-sm before:absolute before:bottom-7 before:left-0 before:top-7 before:w-0.75 before:rounded-r ${accent}`}
                >
                    <div className="flex items-center gap-3.5">
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
                            <Icon size={24} aria-hidden="true" />
                        </span>
                        <h2 id={`${key}-heading`} className="text-xl font-bold text-slate-900">{title}</h2>
                    </div>
                    <p className="mt-5 text-[15px] leading-[1.9] text-slate-700 sm:text-base">{text}</p>
                </article>
            ))}
        </section>
    )
}

function IntroVideo() {
    const videoRef = useRef(null)
    const [started, setStarted] = useState(false)

    const play = () => {
        setStarted(true)
        videoRef.current?.play().catch(() => { }) // the native controls are shown if the browser blocks play()
    }

    return (
        <section aria-labelledby="intro-video-title" className="pb-6">
            <div className="mx-auto max-w-215 rounded-[22px] border border-slate-200 bg-white p-2 shadow-sm">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900">
                    <VideoPlayer
                        url={INTRO_VIDEO.url}
                        poster={INTRO_VIDEO.poster}
                        title={INTRO_VIDEO.title}
                        videoRef={videoRef}
                        autoPlay={false}
                        controls={started}
                        onPlay={() => setStarted(true)}
                    />
                    {!started && (
                        <button type="button" onClick={play} aria-label={`Play ${INTRO_VIDEO.title}`} className="group absolute inset-0 flex items-center justify-center">
                            {INTRO_VIDEO.poster && <img src={INTRO_VIDEO.poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
                            <span className="absolute h-24 w-24 animate-ping rounded-full bg-white/30" aria-hidden="true" />
                            <span className="relative flex h-17 w-17 items-center justify-center rounded-full bg-white shadow-lg transition group-hover:scale-105">
                                <Play size={26} className="ml-1 fill-blue-900 text-blue-900" aria-hidden="true" />
                            </span>
                        </button>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-3">
                    <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-xs font-bold text-blue-900" aria-hidden="true">i</span>
                        <h2 id="intro-video-title" className="text-sm font-semibold text-slate-800 sm:text-[15px]">{INTRO_VIDEO.title}</h2>
                    </div>
                    <button type="button" onClick={play} className="rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800">
                        Watch Now
                    </button>
                </div>
            </div>
        </section>
    )
}

function WelcomeSection() {
    return (
        <section aria-labelledby="welcome-heading" className="sm:py-10 mx-auto w-full max-w-330">
            <div className="mx-auto max-w-325 rounded-[28px] border border-slate-200 bg-linear-to-br from-blue-50 via-white to-emerald-50/60 px-5 py-10 text-center shadow-sm sm:px-10 sm:py-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600">{WELCOME_CONTENT.eyebrow}</p>
                <h2 id="welcome-heading" className="mt-2 text-[clamp(1.6rem,3vw,2rem)] font-bold text-slate-900">{WELCOME_CONTENT.title}</h2>

                <div className="mx-auto mt-4 flex h-1 w-18 overflow-hidden rounded-full" aria-hidden="true">
                    <span className="w-1/3 bg-amber-400" />
                    <span className="w-2/3 bg-blue-700" />
                </div>

                <p className="mx-auto mt-6 max-w-215 text-[15px] leading-[1.9] text-slate-700 sm:text-base">
                    {WELCOME_CONTENT.description}
                </p>

                <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
                    {WELCOME_AUDIENCES.map(({ label, className }) => (
                        <li key={label} className={`rounded-xl border px-4 py-2 text-sm font-semibold ${className}`}>{label}</li>
                    ))}
                </ul>

                <div className="mx-auto mt-6 max-w-88 border-t border-slate-200" aria-hidden="true" />

                <figure className="mt-6">
                    <blockquote className="text-[clamp(1.15rem,2vw,1.4rem)] font-semibold text-slate-800">{WELCOME_CONTENT.quote}</blockquote>
                    <figcaption lang="hi" className="mt-2 text-sm text-slate-500">{WELCOME_CONTENT.tagline}</figcaption>
                </figure>
            </div>
        </section>
    )
}