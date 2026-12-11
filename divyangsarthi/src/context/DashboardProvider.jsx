import { useMemo, useState } from 'react'
import { DashboardContext } from './dashboardContext'
import { PERIODS } from '../constant/constant'

// Shared across the dashboard pages: only the selected analytics period, so it is kept when
// switching pages. Data is loaded by the components that show it (see hooks/usePublicData.js).
export function DashboardProvider({ children }) {
    const [periodKey, setPeriodKey] = useState('today')
    const period = PERIODS.find((p) => p.key === periodKey) ?? PERIODS[0]

    const value = useMemo(() => ({ periods: PERIODS, period, setPeriodKey }), [period])

    return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
}
