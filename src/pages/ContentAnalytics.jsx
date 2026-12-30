import { useDeferredValue, useId, useMemo, useState } from 'react'
import { Link, getRouteApi } from '@tanstack/react-router'
import { ArrowDownRight, ArrowUpRight, BarChart3, CalendarDays, Clock, Eye, MapPin, PlayCircle } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import BackButton from '../components/BackButton'
import IndiaMap from '../components/IndiaMap'
import SearchInput from '../components/SearchInput'
import StatusPanel from '../components/StatusPanel'
import Thumbnail from '../components/Thumbnail'
import Loading from '../components/loader/Loading'
import { fetchContentAnalytics } from '../api'
import { useResource } from '../hooks/useResource'
import { formatNumber } from '../utils'
import { ANALYTICS_PERIODS, DEFAULT_ANALYTICS_PERIOD, VIEW_SCALE, VIEW_SCALE_EMPTY } from '../constant/constant'

const route = getRouteApi('/content-analytics')

const PAGE_STEP = 10 // table rows added each time the list is scrolled to the bottom
const panelClass = 'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'

// 34048.7 hrs -> "34048 hrs 42m"
function formatHours(hours) {
    let h = Math.floor(hours)
    let m = Math.round((hours - h) * 60)
    if (m === 60) { h += 1; m = 0 }
    return m ? `${formatNumber(h)} hrs ${m}m` : `${formatNumber(h)} hrs`
}

// 311 -> "5m 11s", 3725 -> "1h 2m"
function formatSeconds(total) {
    const s = Math.round(total)
    if (s >= 3600) return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`
    if (s >= 60) return s % 60 ? `${Math.floor(s / 60)}m ${s % 60}s` : `${Math.floor(s / 60)}m`
    return `${s}s`
}

function Change({ value, compare }) {
    if (value == null || !compare) return null
    const up = value >= 0
    const Icon = up ? ArrowUpRight : ArrowDownRight
    return (
        <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
            <span className={`inline-flex items-center font-semibold ${up ? 'text-emerald-600' : 'text-rose-600'}`}>
                <Icon size={14} aria-hidden="true" />{Math.abs(value)}%
            </span>
            <span className="sr-only">{up ? 'up' : 'down'}</span>{compare}
        </p>
    )
}

function StatCard({ label, value, change, compare, Icon, tone }) {
    return (
        <div className={`${panelClass} flex items-start justify-between gap-3`}>
            <div className="min-w-0">
                <p className="text-sm font-medium text-slate-600">{label}</p>
                <p className="mt-3 text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl">{value}</p>
                <Change value={change} compare={compare} />
            </div>
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`} aria-hidden="true"><Icon size={20} /></span>
        </div>
    )
}

// Map colour for a state by its rank (quantiles): the states are spread evenly over the colours,
// so a few very large states don't leave every other state in the same colour
function makeColourFor(states) {
    const sorted = states.map((s) => s.views).filter((v) => v > 0).sort((a, b) => a - b)
    return (views) => {
        if (!views || !sorted.length) return VIEW_SCALE_EMPTY
        const below = sorted.filter((v) => v < views).length
        return VIEW_SCALE[Math.min(VIEW_SCALE.length - 1, Math.floor((below / sorted.length) * VIEW_SCALE.length))]
    }
}

const viewsOf = (row) => row.views

function ViewsTip({ rows }) {
    return rows.map((row) => (
        <div key={row.id} className="flex justify-between gap-3">
            <span className="font-semibold text-slate-900">{row.name}</span>
            <span className="tabular-nums text-slate-600">{formatNumber(row.views)} views</span>
        </div>
    ))
}

function RegionMap({ states }) {
    const colourFor = useMemo(() => makeColourFor(states), [states])
    return (
        <section aria-labelledby="views-region" className={panelClass}>
            <div className="flex items-center justify-between gap-3">
                <h2 id="views-region" className="text-base font-semibold text-slate-900">Views by region</h2>
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600">
                    <MapPin size={13} aria-hidden="true" />India
                </span>
            </div>
            <div className="mt-4 flex items-center gap-4 rounded-xl bg-linear-to-br from-slate-50 to-indigo-50/40 p-3">
                <div className="min-w-0 flex-1">
                    <IndiaMap rows={states} metric={viewsOf} colourFor={colourFor} Tip={ViewsTip} legend={null}
                        label="Map of India coloured by video views in each state. The Top states list beside it gives the numbers."
                    />
                </div>
                <div className="flex shrink-0 flex-col items-center gap-1.5 text-[11px] font-medium text-slate-500" aria-hidden="true">
                    <span>High</span>
                    <span className="h-28 w-2 rounded-full" style={{ background: `linear-gradient(to bottom, ${[...VIEW_SCALE].reverse().join(', ')})` }} />
                    <span>Low</span>
                </div>
            </div>
        </section>
    )
}

function TopStates({ states }) {
    const max = Math.max(1, ...states.map((s) => s.views))
    return (
        <section aria-labelledby="top-states" className={panelClass}>
            <div className="flex items-center justify-between gap-3">
                <h2 id="top-states" className="text-base font-semibold text-slate-900">Top states</h2>
                <span className="rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium text-slate-600">Top {states.length}</span>
            </div>
            {states.length ? (
                <ol className="mt-4 divide-y divide-slate-100">
                    {states.map((s, i) => {
                        const ratio = s.views / max
                        return (
                            <li key={s.id} className="grid grid-cols-[1.75rem_minmax(0,1fr)_minmax(4rem,10rem)_4rem] items-center gap-3 py-2.5 text-sm">
                                <span className="text-xs tabular-nums text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                                <span className="truncate text-slate-800">{s.name}</span>
                                <span className="h-1.5 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
                                    <span className={`block h-full rounded-full ${ratio >= 0.5 ? 'bg-[#7ea58b]' : 'bg-[#7b9cc4]'}`} style={{ width: `${Math.max(2, ratio * 100)}%` }} />
                                </span>
                                <span className="text-right text-xs font-medium tabular-nums text-slate-700">{formatNumber(s.views)}</span>
                            </li>
                        )
                    })}
                </ol>
            ) : <p className="mt-6 text-center text-sm text-slate-500">No data</p>}
        </section>
    )
}

function ContentTable({ videos }) {
    const [query, setQuery] = useState('')
    const [shown, setShown] = useState(PAGE_STEP)
    const deferred = useDeferredValue(query.trim().toLowerCase())
    const searchId = useId()

    const matching = deferred ? videos.filter((v) => v.title.toLowerCase().includes(deferred)) : videos
    const rows = matching.slice(0, shown)

    const onSearch = (value) => { setQuery(value); setShown(PAGE_STEP) }
    // Add more rows when the list is scrolled near its end
    const onScroll = (event) => {
        const el = event.currentTarget
        if (shown < matching.length && el.scrollTop + el.clientHeight >= el.scrollHeight - 60) setShown((n) => n + PAGE_STEP)
    }

    return (
        <section aria-labelledby="content-performance" className={panelClass}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <h2 id="content-performance" className="text-base font-semibold text-slate-900">Content performance</h2>
                <label htmlFor={searchId} className="sr-only">Search content by name</label>
                <SearchInput id={searchId} value={query} onChange={onSearch} placeholder="Search content" className="w-full sm:w-72" />
            </div>

            <div onScroll={onScroll} tabIndex={0} aria-label="Content performance table, scroll for more" className="mt-4 max-h-84 overflow-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-140 text-left text-sm">
                    <thead className="sticky top-0 z-10 bg-slate-50 text-xs font-semibold text-slate-700">
                        <tr>
                            <th scope="col" className="px-4 py-3">Content</th>
                            <th scope="col" className="px-4 py-3 text-right">Views</th>
                            <th scope="col" className="px-4 py-3 text-right">Watch time</th>
                            <th scope="col" className="px-4 py-3 text-right">Avg. watch time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {rows.map((v) => (
                            <tr key={v.id} className="transition hover:bg-slate-50">
                                <td className="px-4 py-2.5">
                                    <Link to="/content" search={{ video: v.id }} className="flex items-center gap-3 text-slate-800 hover:text-blue-700">
                                        <Thumbnail src={v.thumbnail} title={v.title} className="aspect-video w-14 shrink-0 rounded-md" letterClassName="text-xs text-indigo-300" />
                                        <span className="line-clamp-2">{v.title}</span>
                                    </Link>
                                </td>
                                <td className="px-4 py-2.5 text-right tabular-nums text-slate-700">{formatNumber(v.views)}</td>
                                <td className="whitespace-nowrap px-4 py-2.5 text-right tabular-nums text-slate-700">{formatNumber(Math.round(v.watchHrs))} hrs</td>
                                <td className="whitespace-nowrap px-4 py-2.5 text-right tabular-nums text-slate-700">{formatSeconds(v.avgSeconds)}</td>
                            </tr>
                        ))}
                        {!rows.length && (
                            <tr><td colSpan={4} className="px-4 py-10 text-center text-slate-500">{deferred ? 'No content matches your search.' : 'No data'}</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 text-xs text-slate-500">
                <p aria-live="polite">Showing {rows.length} of {formatNumber(matching.length)} videos</p>
                {rows.length < matching.length && <p>Scroll to explore more</p>}
            </div>
        </section>
    )
}

export default function ContentAnalytics() {
    const { period = DEFAULT_ANALYTICS_PERIOD } = route.useSearch()
    const navigate = route.useNavigate()
    const periodId = useId()
    const current = ANALYTICS_PERIODS.find((p) => p.id === period) ?? ANALYTICS_PERIODS.at(-1)

    const { status, data, error, retry } = useResource((force) => fetchContentAnalytics({ period, force }), [period])
    const s = data?.summary ?? {}

    const onPeriod = (event) => {
        const next = event.target.value
        navigate({ search: { period: next === DEFAULT_ANALYTICS_PERIOD ? undefined : next }, replace: true, resetScroll: false })
    }

    return (
        <div>
            <Loading loading={status === 'loading'} ariaLabel="Loading content analytics" />
            <PageBanner title="Content Analytics" />

            <div className="mx-auto max-w-300 px-4 pt-6 sm:px-6">
                <BackButton />

                <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-4 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700">
                                <BarChart3 size={14} aria-hidden="true" />Content insights
                            </p>
                            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">Content analytics <span className="font-normal">overview</span></h2>
                        </div>
                        <div className="sm:w-48">
                            <label htmlFor={periodId} className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                                <CalendarDays size={14} aria-hidden="true" />Reporting period
                            </label>
                            <select id={periodId} value={current.id} onChange={onPeriod}
                                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 shadow-sm outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
                            >
                                {ANALYTICS_PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                            </select>
                        </div>
                    </div>

                    <StatusPanel status={status === 'loading' ? 'idle' : status} error={error} onRetry={retry}>
                        {data && (
                            <div className="mt-6 space-y-5">
                                <div className="grid gap-4 md:grid-cols-3">
                                    <StatCard label="Total views" value={formatNumber(s.totalViews ?? 0)} change={s.totalViewsChange} compare={current.compare} Icon={Eye} tone="bg-orange-50 text-orange-500" />
                                    <StatCard label="Total watch time" value={formatHours(s.totalWatchTimeHrs ?? 0)} change={s.totalWatchTimeChange} compare={current.compare} Icon={PlayCircle} tone="bg-blue-50 text-blue-600" />
                                    <StatCard label="Average watch time" value={formatSeconds(s.avgWatchTimeSeconds ?? 0)} change={s.avgWatchTimeChange} compare={current.compare} Icon={Clock} tone="bg-emerald-50 text-emerald-600" />
                                </div>

                                <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                                    <RegionMap states={data.states} />
                                    <TopStates states={data.topStates} />
                                </div>

                                {/* key: a new period starts the table again from the top */}
                                <ContentTable key={period} videos={data.videos} />
                            </div>
                        )}
                    </StatusPanel>
                </div>
            </div>
        </div>
    )
}
