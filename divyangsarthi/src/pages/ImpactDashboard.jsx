import { useCallback, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpDown, Building2, Eye, GraduationCap, RefreshCw, Stethoscope, UserRound, Users } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import StatusPanel from '../components/StatusPanel'
import InstitutesModal from '../components/InstitutesModal'
import InstituteDetailsPanel from '../components/InstituteDetailsPanel'
import { AgeCard, GenderCard } from '../components/DemographicsCards'
import { buttonClass } from '../constant/constant'
import { formatNumber } from '../components/utils'
import { useImpactDashboard } from '../hooks/useImpactDashboard'

const ROLE_ICONS = { institutes: Building2, educators: GraduationCap, parents: Users, therapists: Stethoscope }
const TONES = ['indigo', 'emerald', 'amber', 'sky']
const card = 'rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6'

// Shows the skeleton / error (with its own Retry) / empty state, else the content
function Section({ state, onRetry, empty = false, children }) {
    return <StatusPanel status={state.status} error={state.error} onRetry={onRetry} empty={state.status === 'success' && empty}>{children}</StatusPanel>
}

function SortIcon({ active, dir }) {
    if (!active) return <ArrowUpDown size={13} className="text-slate-300" />
    return dir === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />
}

function StateTable({ rows, columns, onOpen }) {
    const [sort, setSort] = useState({ key: 'name', dir: 'asc' })

    const sorted = useMemo(() => {
        const factor = sort.dir === 'asc' ? 1 : -1
        return [...rows].sort((a, b) =>
            sort.key === 'name' ? factor * a.name.localeCompare(b.name) : factor * (a.metrics[sort.key] - b.metrics[sort.key]),
        )
    }, [rows, sort])

    const toggle = (key) =>
        setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: key === 'name' ? 'asc' : 'desc' }))

    const headers = [{ key: 'name', label: 'State' }, ...columns]
    const ariaSort = (key) => (sort.key === key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none')

    return (
        <div className="max-h-120 overflow-auto">
            <table className="w-full min-w-120 text-left text-sm">
                <caption className="sr-only">State-wise summary. Use the Details button to list a state's institutes.</caption>
                <thead className="sticky top-0 bg-slate-50/95 backdrop-blur">
                    <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        {headers.map(({ key, label }) => (
                            <th key={key} scope="col" aria-sort={ariaSort(key)} className={`px-4 py-3 ${key === 'name' ? '' : 'text-right'}`}>
                                <button type="button" onClick={() => toggle(key)} className={`inline-flex items-center gap-1 uppercase tracking-wider hover:text-indigo-700 ${key === 'name' ? '' : 'flex-row-reverse'}`}>
                                    {label}<SortIcon active={sort.key === key} dir={sort.dir} />
                                </button>
                            </th>
                        ))}
                        <th scope="col" className="px-4 py-3 text-right">Details</th>
                    </tr>
                </thead>
                <tbody>
                    {sorted.map((row) => (
                        <tr key={row.id} className="border-b border-slate-100 transition-colors last:border-0 hover:bg-indigo-50/40">
                            <th scope="row" className="px-4 py-3 text-left font-medium text-slate-900">{row.name}</th>
                            {columns.map(({ key }) => (
                                <td key={key} className="px-4 py-3 text-right tabular-nums text-slate-600">{formatNumber(row.metrics[key])}</td>
                            ))}
                            <td className="px-4 py-3 text-right">
                                <button
                                    type="button"
                                    onClick={() => onOpen(row.id)}
                                    aria-label={`View ${row.institutes.length} institutes in ${row.name}`}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95"
                                >
                                    <Eye size={14} />View
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default function ImpactDashboard() {
    const { sections, lastUpdated, busy, refresh } = useImpactDashboard()
    const { summary, states, demographics } = sections

    const [stateId, setStateId] = useState(null) // state whose institutes are listed in the modal
    const [instituteId, setInstituteId] = useState(null) // institute shown in the side panel
    const closeModal = useCallback(() => { setStateId(null); setInstituteId(null) }, [])
    const closePanel = useCallback(() => setInstituteId(null), [])

    const stateRows = states.data?.rows ?? []
    const stateColumns = states.data?.columns ?? []
    const selectedState = stateRows.find((r) => r.id === stateId)
    const selectedInstitute = selectedState?.institutes.find((i) => i.id === instituteId)

    const kpis = summary.data ? [{ key: 'total', label: 'Total students', value: summary.data.total }, ...summary.data.roles] : []

    return (
        <section className="space-y-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <PageHeader eyebrow="Impact" title="Impact dashboard" subtitle="Collaboration summary, state-wise reach and student demographics." />
                <div className="flex items-center gap-3">
                    <p aria-live="polite" className="text-xs text-slate-500">
                        {lastUpdated ? <>Last updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</> : 'Loading…'}
                    </p>
                    <button type="button" onClick={() => refresh()} disabled={busy} className={buttonClass}>
                        <RefreshCw size={15} className={busy ? 'animate-spin' : ''} />{busy ? 'Refreshing…' : 'Refresh'}
                    </button>
                </div>
            </div>

            {/* B: summary */}
            {summary.status === 'loading' ? (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                    {Array.from({ length: 5 }, (_, i) => <StatusPanel key={i} status="loading" />)}
                </div>
            ) : (
                <Section state={summary} onRetry={() => refresh(['summary'])}>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
                        {kpis.map((kpi, index) => (
                            <StatCard key={kpi.key} label={kpi.label} value={formatNumber(kpi.value)} icon={ROLE_ICONS[kpi.key] ?? (kpi.key === 'total' ? GraduationCap : UserRound)} tone={TONES[index % TONES.length]} />
                        ))}
                    </div>
                </Section>
            )}

            {/* <div className="grid gap-6 xl:grid-cols-5"> */}
                {/* C: state-wise */}
                <div className={card}>
                    <h2 className="text-lg font-semibold text-slate-900">State-wise summary</h2>
                    <p className="mb-4 mt-0.5 text-sm text-slate-500">Click a column to sort. Use View to see the institutes of a state.</p>
                    <Section state={states} onRetry={() => refresh(['states'])} empty={stateRows.length === 0}>
                        <StateTable rows={stateRows} columns={stateColumns} onOpen={setStateId} />
                    </Section>
                </div>

                {/* D: demographics (one API, two cards) */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <GenderCard state={demographics} onRetry={() => refresh(['demographics'])} />
                    <AgeCard state={demographics} onRetry={() => refresh(['demographics'])} />
                </div>
            {/* </div> */}

            {selectedState && (
                <InstitutesModal state={selectedState} selectedId={instituteId} onSelect={setInstituteId} onClose={closeModal} />
            )}
            {selectedInstitute && <InstituteDetailsPanel institute={selectedInstitute} onClose={closePanel} />}
        </section>
    )
}