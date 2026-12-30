import { useCallback, useMemo, useState } from 'react'
import { Map as MapIcon } from 'lucide-react'
import InfoPage from '../components/InfoPage'
import StatusPanel from '../components/StatusPanel'
import Skeleton from '../components/Skeleton'
import CollaborationTable from '../components/CollaborationTable'
import IndiaMap from '../components/IndiaMap'
import InstitutesModal from '../components/InstitutesModal'
import InstituteDetailsPanel from '../components/InstituteDetailsPanel'
import { AgeCard, GenderCard } from '../components/DemographicsCards'
import { COLLABORATION_TOTALS, cardClass } from '../constant/constant'
import { useDemographics, usePublicStateSummary, usePublicSummary } from '../hooks/usePublicData'
import { normalizeCollaborationTotals, normalizeStates } from '../collaboration/normalize'
import { formatNumber } from '../utils'

const sectionCard = `${cardClass} overflow-hidden`

// Menu -> Collaboration: totals, state table, India map and demographics.
// Data: /public/summary (totals), /public/state-summary (table, map, institutes), /demographics (charts).
export default function Collaboration() {
    const summary = usePublicSummary()
    const stateSummary = usePublicStateSummary()
    const demographics = useDemographics()

    const totals = useMemo(() => (summary.data ? normalizeCollaborationTotals(summary.data) : null), [summary.data])
    const rows = useMemo(() => (stateSummary.data ? normalizeStates(stateSummary.data).rows : []), [stateSummary.data])

    const [stateId, setStateId] = useState(null) // state whose institutes are listed in the pop-up
    const [instituteId, setInstituteId] = useState(null) // institute shown in the side panel
    const closeModal = useCallback(() => { setStateId(null); setInstituteId(null) }, [])
    const closePanel = useCallback(() => setInstituteId(null), [])
    const selectedState = rows.find((row) => row.id === stateId)
    const selectedInstitute = selectedState?.institutes.find((institute) => institute.id === instituteId)

    return (
        <InfoPage title="Collaboration">
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.15em] text-blue-800">Our collaboration network</p>

            {/* Totals */}
            <div className="mt-5">
                {summary.status === 'loading' ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" aria-busy="true">
                        {COLLABORATION_TOTALS.map(({ key }) => <Skeleton key={key} className="h-38" rounded="rounded-xl" color="bg-slate-200/60" />)}
                    </div>
                ) : (
                    <StatusPanel status={summary.status} error={summary.error} onRetry={summary.retry}>
                        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                            {COLLABORATION_TOTALS.map(({ key, label, Icon, tone }, index) => {
                                const highlighted = index === 0
                                return (
                                    <li key={key} className={`flex min-h-38 flex-col justify-between gap-4 rounded-xl border p-4 ${highlighted
                                        ? 'border-transparent bg-linear-to-br from-[#16264a] to-[#24477a] text-white shadow-md'
                                        : 'border-slate-200 bg-white text-slate-900 shadow-sm'}`}
                                    >
                                        <div className="flex items-center gap-2.5">
                                            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tone}`}><Icon size={16} aria-hidden="true" /></span>
                                            <span className={`text-[11px] font-semibold leading-snug ${highlighted ? 'text-white' : 'text-slate-600'}`}>{label}</span>
                                        </div>
                                        <span className="text-3xl font-bold tabular-nums tracking-tight">{formatNumber(totals?.[key] ?? 0)}</span>
                                    </li>
                                )
                            })}
                        </ul>
                    </StatusPanel>
                )}
            </div>

            {/* State table */}
            <section aria-labelledby="collab-table-title" className={`${sectionCard} mt-6`}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                    <h2 id="collab-table-title" className="text-xl font-bold tracking-tight text-[#0f1a33]">Statistics at a glance</h2>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-medium text-slate-600">
                        <MapIcon size={14} aria-hidden="true" />All states &amp; union territories
                    </span>
                </div>
                <div className="p-4 sm:p-5">
                    <StatusPanel status={stateSummary.status} error={stateSummary.error} onRetry={stateSummary.retry} empty={stateSummary.status === 'success' && rows.length === 0}>
                        <CollaborationTable rows={rows} onOpen={setStateId} />
                    </StatusPanel>
                </div>
            </section>

            {/* Map */}
            <section aria-labelledby="collab-map-title" className={`${sectionCard} mt-6`}>
                <h2 id="collab-map-title" className="border-b border-slate-100 px-5 py-4 text-xl font-semibold tracking-tight text-[#0f1a33] sm:px-6">Institutes Across India</h2>
                <div className="p-4 sm:p-6">
                    <StatusPanel status={stateSummary.status} error={stateSummary.error} onRetry={stateSummary.retry} empty={stateSummary.status === 'success' && rows.length === 0}>
                        <IndiaMap rows={rows} onSelect={setStateId} />
                    </StatusPanel>
                </div>
            </section>

            {/* Demographics (same cards as the Impact page) */}
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <GenderCard state={demographics} onRetry={demographics.retry} />
                <AgeCard state={demographics} onRetry={demographics.retry} />
            </div>

            {selectedState && <InstitutesModal state={selectedState} selectedId={instituteId} onSelect={setInstituteId} onClose={closeModal} />}
            {selectedInstitute && <InstituteDetailsPanel institute={selectedInstitute} onClose={closePanel} />}
        </InfoPage>
    )
}
