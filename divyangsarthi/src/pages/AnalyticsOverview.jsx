import { Clock3, Eye, PlayCircle, Users } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import SegmentedControl from '../components/SegmentedControl'
import StatCard from '../components/StatCard'
import StatusPanel from '../components/StatusPanel'
import { useMemo } from 'react'
import { cardClass } from '../constant/constant'
import { formatNumber, getTopStates, getVideoSummary, getVisitorStatsByParam } from '../utils'
import { useDashboard } from '../context/dashboardContext'
import { useVideoAnalytics, useVisitorStats } from '../hooks/usePublicData'

export default function AnalyticsOverview() {
  const { periods, period, setPeriodKey } = useDashboard()
  const visitor = useVisitorStats()
  const analytics = useVideoAnalytics(period.param)

  const visitorTotals = useMemo(() => (visitor.data ? getVisitorStatsByParam(visitor.data, period.param) : {}), [visitor.data, period.param])
  const videoSummary = useMemo(() => (analytics.data ? getVideoSummary(analytics.data) : {}), [analytics.data])
  const topStates = useMemo(() => (analytics.data ? getTopStates(analytics.data) : []), [analytics.data])

  const maxViews = Math.max(...topStates.map((s) => s.views), 1)

  const cards = [
    { source: visitor, label: 'Total visitors', value: formatNumber(visitorTotals.visitors), icon: Users, tone: 'indigo' },
    { source: visitor, label: 'Total page views', value: formatNumber(visitorTotals.pageViews), icon: Eye, tone: 'sky' },
    { source: analytics, label: 'Total video views', value: formatNumber(videoSummary.totalViews), icon: PlayCircle, tone: 'emerald' },
    { source: analytics, label: 'Total watch hours', value: `${formatNumber(videoSummary.totalWatchTimeHrs)} hrs`, icon: Clock3, tone: 'amber' },
  ]

  return <section className="space-y-8">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <PageHeader eyebrow="Overview" title="Analytics overview" subtitle="A snapshot of visitors and video engagement." />
      <SegmentedControl toggle label="Video analytics period" items={periods.map(({ key, label }) => ({ id: key, label }))} value={period.key} onChange={setPeriodKey} />
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <StatusPanel key={card.label}status={card.source.status} error={card.source.error} onRetry={card.source.retry}>
          <StatCard label={card.label} value={card.value} hint={period.label} icon={card.icon} tone={card.tone} />
        </StatusPanel>
      ))}
    </div>

    <div className={`${cardClass} p-5 sm:p-6`}>
      <div className="mb-5">
        <h3 className="text-lg font-semibold text-slate-900">Top 5 states by video views</h3>
        <p className="mt-0.5 text-sm text-slate-500">Ranked by video engagement ({period.label.toLowerCase()}).</p>
      </div>
      <StatusPanel status={analytics.status} error={analytics.error} onRetry={analytics.retry} empty={analytics.status === 'success' && topStates.length === 0}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-105 text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="pb-3 pr-4">Rank</th>
                <th className="pb-3 pr-4">State</th>
                <th className="hidden pb-3 pr-4 sm:table-cell"><span className="sr-only">Share</span></th>
                <th className="pb-3 text-right">Video views</th>
              </tr>
            </thead>
            <tbody>
              {topStates.map((item, index) => (
                <tr key={`${item.state}-${index}`} className="border-b border-slate-50 transition-colors last:border-0 hover:bg-slate-50/70">
                  <td className="py-3.5 pr-4">
                    <span className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${index === 0 ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>{index + 1}</span>
                  </td>
                  <td className="py-3.5 pr-4 font-medium text-slate-800">{item.state}</td>
                  <td className="hidden w-1/3 py-3.5 pr-6 sm:table-cell" aria-hidden="true">
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-linear-to-r from-indigo-500 to-violet-500 transition-all duration-500" style={{ width: `${(item.views / maxViews) * 100}%` }} />
                    </div>
                  </td>
                  <td className="py-3.5 text-right font-semibold tabular-nums text-slate-700">{formatNumber(item.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </StatusPanel>
    </div>
  </section>
}