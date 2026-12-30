import { useDeferredValue, useMemo, useRef, useState } from 'react'
import { Link, getRouteApi, useRouter } from '@tanstack/react-router'
import { ArrowRight, BarChart3, Eye, FileText, ListChecks, Sparkles, Trophy } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import BackButton from '../components/BackButton'
import SearchInput from '../components/SearchInput'
import SegmentedControl from '../components/SegmentedControl'
import StatusPanel from '../components/StatusPanel'
import Modal from '../components/Modal'
import VideoPlayer from '../components/VideoPlayer'
import VideoCard, { YouTubeIcon } from '../components/VideoCard'
import Loading from '../components/loader/Loading'
import { fetchVideoLibrary } from '../api'
import { usePolledQuery } from '../hooks/usePolledQuery'
import { formatNumber } from '../utils'
import { PARENT_REGISTER_URL, RESOURCE_LANGUAGES, RESOURCE_TEXT, TOP_CONTENT_LIMIT, VIDEO_CATEGORIES, cardClass } from '../constant/constant'

const route = getRouteApi('/content')

// While this page is open (and the tab visible), re-fetch the library this often so the view counts on
// every card and in the open video stay current. The library is the only endpoint with view counts (~540 KB),
// so this is slower than the stats polling. Swap in a lighter views-only endpoint here if the API adds one.
const VIDEO_VIEWS_POLL_MS = 60_000

const SHOW = [
    { id: 'all', label: 'All content' },
    { id: 'new', label: 'Newest' },
]

const byViews = (a, b) => b.views - a.views

// Video id -> its place by views (0 = most watched), taken from the first load. The page sorts by this
// rank, so cards keep their places while polling updates the view numbers on them.
const rankByViews = (library) => new Map([...library.English, ...library.Hindi].sort(byViews).map((v, i) => [v.id, i]))

// Ranked videos in their first-load order; videos added since then go after them, most watched first.
const byRank = (rank) => (a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity) || byViews(a, b)

const matches = (video, query) => !query || video.title.toLowerCase().includes(query)

function EmptyText({ children }) {
    return <p className="rounded-xl border border-dashed border-slate-300 bg-white/60 px-4 py-8 text-center text-sm text-slate-500">{children}</p>
}

// Category name -> its videos, ordered by compare. Known categories keep their order; anything new goes after them.
function groupByCategory(videos, known, compare) {
    const groups = new Map(known.map((name) => [name, []]))
    for (const video of videos) {
        const name = video.category || 'Other'
        if (!groups.has(name)) groups.set(name, [])
        groups.get(name).push(video)
    }
    for (const list of groups.values()) list.sort(compare)
    return [...groups]
}

function VideoDialog({ video, onClose }) {
    const source = video.video || video.youtubeUrl
    const links = [
        video.youtubeUrl && { href: video.youtubeUrl, label: 'Watch on YouTube', icon: <YouTubeIcon size={16} /> },
        video.tlmUrl && { href: video.tlmUrl, label: 'Teaching material (PDF)', icon: <FileText size={16} className="text-blue-700" aria-hidden="true" /> },
        video.taskAnalysisUrl && { href: video.taskAnalysisUrl, label: 'Task analysis (PDF)', icon: <ListChecks size={16} className="text-emerald-700" aria-hidden="true" /> },
    ].filter(Boolean)

    return (
        <Modal title={video.title} eyebrow={video.category || 'Learning video'} onClose={onClose} size="max-w-4xl">
            <div className="overflow-y-auto p-4 sm:p-5">
                <div className="aspect-video overflow-hidden rounded-xl bg-black">
                    {source
                        ? <VideoPlayer key={video.id} url={source} title={video.title} poster={video.thumbnail} />
                        : <p className="grid h-full place-items-center p-6 text-center text-sm text-slate-300">This video is not available right now.</p>}
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm text-slate-600">
                        <Eye size={16} aria-hidden="true" />{formatNumber(video.views)} views
                    </span>
                    {links.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {links.map(({ href, label, icon }) => (
                                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
                                >
                                    {icon}{label}<span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    )
}

export default function ResourceHub() {
    const search = route.useSearch()
    const navigate = route.useNavigate()
    const router = useRouter()
    const openedHere = useRef(false) // true when the dialog was opened from this page (closing goes back instead of adding a history entry)

    const [query, setQuery] = useState('')
    const [show, setShow] = useState('all')
    const deferredQuery = useDeferredValue(query.trim().toLowerCase())

    const language = RESOURCE_LANGUAGES.find((l) => l.id === (search.lang ?? 'en'))
    const text = RESOURCE_TEXT[language.key]
    const { status, data, error, retry } = usePolledQuery(
        ['video-library'],
        () => fetchVideoLibrary({ force: true }),
        VIDEO_VIEWS_POLL_MS,
    )

    // Card order is fixed from the first load (see rankByViews); later polls only change the numbers.
    const [rank, setRank] = useState(null)
    if (data && !rank) setRank(rankByViews(data))
    const compare = useMemo(() => (rank ? byRank(rank) : byViews), [rank])

    const videos = useMemo(() => data?.[language.key] ?? [], [data, language.key])

    const top = useMemo(
        () => [...videos].sort(compare).slice(0, TOP_CONTENT_LIMIT).filter((v) => matches(v, deferredQuery)),
        [videos, compare, deferredQuery],
    )

    const categories = useMemo(() => {
        const visible = videos.filter((v) => (show === 'all' || v.isNew) && matches(v, deferredQuery))
        return groupByCategory(visible, VIDEO_CATEGORIES[language.key], compare)
    }, [videos, show, deferredQuery, language.key, compare])

    // A shared link may point at a video from the other language, so look in both
    const openVideo = search.video && data ? [...data.English, ...data.Hindi].find((v) => v.id === search.video) : null

    const emptyText = deferredQuery ? 'No videos match your search.' : show === 'new' ? 'No newest videos found.' : 'No videos are available in this category.'

    const shareUrl = (video) => `${window.location.origin}/content?${search.lang ? `lang=${search.lang}&` : ''}video=${encodeURIComponent(video.id)}`

    const onOpen = (video) => {
        openedHere.current = true
        navigate({ search: (prev) => ({ ...prev, video: video.id }), resetScroll: false })
    }

    const onClose = () => {
        if (openedHere.current) { openedHere.current = false; router.history.back() }
        else navigate({ search: (prev) => ({ ...prev, video: undefined }), replace: true, resetScroll: false })
    }

    const onLanguage = (id) => navigate({ search: (prev) => ({ ...prev, lang: id === 'hi' ? 'hi' : undefined }), replace: true, resetScroll: false })

    return (
        <div>
            <Loading loading={status === 'loading'} ariaLabel="Loading content library" />
            <PageBanner title="Resource Hub" />

            <div className="mx-auto max-w-330 px-4 pt-6 sm:px-6">
                <BackButton />

                <Link to="/content-analytics" aria-label="Content Analytics: views, watch time and top states"
                    className="group mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#0f1a33] px-4 py-4 text-white shadow-lg shadow-slate-900/10 transition hover:bg-[#16244a] sm:px-5 sm:py-5"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-sm font-semibold">
                        <BarChart3 size={16} aria-hidden="true" />Content Analytics
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/20 bg-white/10 transition group-hover:translate-x-0.5 group-hover:bg-white/20" aria-hidden="true">
                        <ArrowRight size={17} />
                    </span>
                </Link>

                <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <SearchInput value={query} onChange={setQuery} placeholder="Search learning content..." aria-label="Search learning content"
                        className="w-full lg:max-w-md" />
                    <div className="flex flex-wrap items-center gap-2">
                        <SegmentedControl toggle tone="dark" label="Show" items={SHOW} value={show} onChange={setShow} />
                        <SegmentedControl toggle tone="dark" label="Language" items={RESOURCE_LANGUAGES} value={language.id} onChange={onLanguage} />
                    </div>
                </div>

                <StatusPanel status={status === 'loading' ? 'idle' : status} error={error} onRetry={retry}>
                    {status === 'success' && (
                        <div lang={language.lang}>
                            <section aria-labelledby="top-content" className={`${cardClass} mt-6 p-4 sm:p-5`}>
                                <div className="mb-4 flex items-center justify-between gap-3">
                                    <h2 id="top-content" className="inline-flex items-center gap-2 text-lg font-bold text-slate-900">
                                        <Trophy size={20} className="text-orange-500" aria-hidden="true" />{text.top}
                                    </h2>
                                    <span lang="en" className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700">Top {TOP_CONTENT_LIMIT}</span>
                                </div>
                                {top.length
                                    ? <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-10">
                                        {top.map((video) => <li key={video.id}><VideoCard compact video={video} onOpen={onOpen} shareUrl={shareUrl(video)} /></li>)}
                                    </ul>
                                    : <EmptyText>No videos match your search.</EmptyText>}
                            </section>

                            <h2 className="mt-10 inline-flex items-center gap-2 text-2xl font-bold text-slate-900">
                                <Sparkles size={22} className="text-blue-700" aria-hidden="true" />{text.main}
                            </h2>

                            {categories.map(([name, list]) => (
                                <section key={name} aria-label={name} className="mt-6">
                                    <div className="mb-3 flex items-center gap-3">
                                        <h3 className="text-lg font-semibold text-[#0f1a33]">{name}</h3>
                                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">{list.length}</span>
                                        <span className="h-px flex-1 bg-slate-200" aria-hidden="true" />
                                    </div>
                                    {list.length
                                        ? <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                            {list.map((video) => <li key={video.id}><VideoCard video={video} onOpen={onOpen} shareUrl={shareUrl(video)} /></li>)}
                                        </ul>
                                        : <EmptyText>{emptyText}</EmptyText>}
                                </section>
                            ))}

                            <div className="mt-10 flex flex-col items-center gap-3 rounded-2xl bg-[#0f1a33] px-6 py-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
                                <p lang="en" className="text-base font-semibold">For more content, please register for access</p>
                                <a href={PARENT_REGISTER_URL} target="_blank" rel="noopener noreferrer" lang="en"
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-orange-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-orange-200"
                                >
                                    Register<ArrowRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </div>
                        </div>
                    )}
                </StatusPanel>
            </div>

            {openVideo && <VideoDialog video={openVideo} onClose={onClose} />}
        </div>
    )
}
