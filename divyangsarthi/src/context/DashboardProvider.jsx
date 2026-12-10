import { useMemo, useState } from 'react'
import { fetchPublicStateSummary, fetchPublicSummary, fetchVideoAnalytics, fetchVideoCatalog, fetchVisitorStats } from '../api'
import { useResource } from '../hooks/useResource'
import { DashboardContext } from './dashboardContext'
import { getTopStates, getVideoAnalytics, getVideoSummary, getVisitorStatsByParam } from '../components/utils'
import { PERIODS } from '../constant/constant'

export function DashboardProvider({ children }) {
    const [periodKey, setPeriodKey] = useState('today')
    const period = PERIODS.find((p) => p.key === periodKey) ?? PERIODS[0]

    const visitor = useResource((force) => fetchVisitorStats({ force }), [])

    const analytics = useResource(
        (force) => fetchVideoAnalytics({ period: period.param, force }),
        [period.param],
    )

    const allAnalytics = useResource((force) => fetchVideoAnalytics({ period: 'all', force }), [])
    const catalog = useResource((force) => fetchVideoCatalog({ force }), [])
    const summary = useResource((force) => fetchPublicSummary({ force }), [])
    const stateSummary = useResource((force) => fetchPublicStateSummary({ force }), [])

    const visitorTotals = useMemo(
        () => (visitor.data ? getVisitorStatsByParam(visitor.data, period.param) : {}),
        [visitor.data, period.param],
    )
    const videoSummary = useMemo(() => (analytics.data ? getVideoSummary(analytics.data) : {}), [analytics.data])
    const topStates = useMemo(() => (analytics.data ? getTopStates(analytics.data) : []), [analytics.data])
    const videoRecords = useMemo(() => (allAnalytics.data ? getVideoAnalytics(allAnalytics.data) : []), [allAnalytics.data])

    const value = useMemo(
        () => ({ periods: PERIODS, period, setPeriodKey, visitor, visitorTotals, analytics, videoSummary, topStates, videoRecords, catalog, summary, stateSummary }),
        [period, visitor, visitorTotals, analytics, videoSummary, topStates, videoRecords, catalog, summary, stateSummary],
    )

    return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}