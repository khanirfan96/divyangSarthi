import { useMemo, useState } from 'react'
import Carousel from '../../components/Carousel'
import SearchInput from '../../components/SearchInput'
import Skeleton from '../../components/Skeleton'
import { COLLABORATION_TITLE, STATE_CARD_PER_VIEW, STATE_LOGOS, STATE_METRICS } from '../../constant/constant'
import { usePublicStateSummary } from '../../hooks/usePublicData'
import { normalizeStateCards } from '../../collaboration/normalize'
import { formatNumber } from '../../utils'
import SectionHeading from './SectionHeading'

// State-wise cards from /api/analytics/public/state-summary, filterable by name
export default function CollaborationStats() {
    const stateSummary = usePublicStateSummary()
    const [query, setQuery] = useState('')

    const states = useMemo(() => (stateSummary.data ? normalizeStateCards(stateSummary.data) : []), [stateSummary.data])
    const search = query.trim().toLowerCase()
    const filtered = useMemo(() => (search ? states.filter((s) => s.name.toLowerCase().includes(search)) : states), [states, search])

    return (
        <section aria-labelledby="collab-heading" className="mx-auto w-full max-w-330 px-4 pb-6 sm:px-0">
            <SectionHeading id="collab-heading" center underline>{COLLABORATION_TITLE}</SectionHeading>

            <SearchInput id="state-search" value={query} onChange={setQuery} placeholder="Enter state name..." aria-label="Search states"
                className="mx-auto mt-6 max-w-md" iconClassName="left-4 text-slate-500"
                inputClassName="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-800 shadow-sm outline-none placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
            />

            <div className="mt-6" aria-live="polite">
                {stateSummary.status === 'loading' && (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
                        {Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-64 border border-slate-200" rounded="rounded-2xl" color="bg-slate-100" />)}
                    </div>
                )}

                {stateSummary.status === 'error' && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
                        <p>Could not load state statistics.</p>
                        <button type="button" onClick={stateSummary.retry} className="mt-3 rounded-lg bg-blue-800 px-4 py-2 font-semibold text-white hover:bg-blue-900">Try again</button>
                    </div>
                )}

                {stateSummary.status === 'success' && (filtered.length ? (
                    <Carousel key={search} items={filtered} getKey={(s) => s.id} renderItem={(s) => <StateCard state={s} />} perView={STATE_CARD_PER_VIEW} variant="footer" label="states" />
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
                    <img src={logo} alt={`${state.name} emblem`} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
                </span>
                <h3 className="truncate font-semibold text-slate-900">{state.name}</h3>
            </header>
            <dl className="grid grid-cols-2 gap-2.5 p-4">
                {STATE_METRICS.map(({ key, label, Icon, tone }) => (
                    <div key={key} className={`flex flex-col-reverse rounded-xl border bg-linear-to-br px-3 py-3 ${tone}`}>
                        <dt className="mt-1 text-xs text-slate-600">{label}</dt>
                        <dd className="flex items-center justify-between">
                            <span className="text-lg font-bold text-slate-900">{formatNumber(state[key])}</span>
                            <Icon size={15} aria-hidden="true" />
                        </dd>
                    </div>
                ))}
            </dl>
        </article>
    )
}
