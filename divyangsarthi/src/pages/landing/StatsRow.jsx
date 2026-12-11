import Skeleton from '../../components/Skeleton'
import { LANDING_STATS } from '../../constant/constant'
import { usePublicSummary } from '../../hooks/usePublicData'

// Platform totals (users, students, assessments...) from /api/analytics/public/summary
export default function StatsRow() {
    const summary = usePublicSummary()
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
                        {loading ? <Skeleton className="my-1.5 h-7 w-20" />
                            : <p className="text-[clamp(1.4rem,2.4vw,2rem)] font-bold leading-tight text-slate-900">{display(getValue)}</p>}
                        <p className="text-sm text-slate-600">{label}</p>
                    </div>
                </div>
            ))}
        </div>
    )
}
