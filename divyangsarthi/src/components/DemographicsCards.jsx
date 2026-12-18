import { useState } from 'react'
import { BarChart3, Users } from 'lucide-react'
import StatusPanel from './StatusPanel'
import { formatNumber } from '../utils'
import { cardClass } from '../constant/constant'

const GENDER_COLORS = { male: '#c7dff4', female: '#f8dfc8', other: '#ddd6f3' }
const FALLBACK_COLORS = ['#c9e8d6', '#fbe7a8', '#f5c6d0', '#cfd8dc']
const BAR = '#c7dff4'
const BAR_TOP = '#c3e6d4'

const sum = (items) => items.reduce((total, item) => total + item.value, 0)
const percent = (value, total) => (total ? ((value / total) * 100).toFixed(2) : '0.00')
const compact = (v) => (v >= 1000 ? `${v / 1000}k` : v)

// Axis top and step for 4 gridline intervals with round numbers (e.g. max 48,000 -> 0, 15k, 30k, 45k, 60k)
function niceAxis(max, intervals = 4) {
    if (max <= 0) return { top: intervals, step: 1 }
    const raw = max / intervals
    const power = 10 ** Math.floor(Math.log10(raw))
    const step = [1, 1.5, 2, 2.5, 3, 5, 10].map((n) => n * power).find((n) => n >= raw)
    return { top: step * intervals, step }
}

const tooltipClass = 'pointer-events-none rounded-xl border border-slate-200 bg-white px-3 py-2 text-center shadow-[0_8px_24px_rgba(15,23,42,0.12)]'

// Ring chart drawn with SVG arcs, starting at 12 o'clock and going clockwise, 2° gap between slices.
// Hovering a slice shows its numbers in the middle.
function Donut({ items, total }) {
    const [active, setActive] = useState(null)
    const R = 89 // centre line of the ring (outer 100, inner 78, as a share of the 200-unit box)
    const C = 2 * Math.PI * R
    const gap = items.length > 1 ? 2 : 0
    const sweeps = items.map((item) => (total ? (item.value / total) * 360 : 0))
    const slices = items.map((item, i) => ({
        item,
        start: sweeps.slice(0, i).reduce((a, b) => a + b, 0), // degrees before this slice
        length: Math.max(sweeps[i] ? 0.6 : 0, sweeps[i] - gap),
    }))

    return (
        <div className="relative mx-auto aspect-square h-full max-w-full" onMouseLeave={() => setActive(null)}>
            <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
                {slices.map(({ item, start: from, length }) => (
                    <circle key={item.label} cx="100" cy="100" r={R} fill="none" stroke={item.color} strokeWidth="22"
                        strokeDasharray={`${(length / 360) * C} ${C}`} strokeDashoffset={-(from / 360) * C}
                        className={`transition-opacity ${active && active !== item ? 'opacity-60' : ''}`}
                        onMouseEnter={() => setActive(item)}
                    />
                ))}
            </svg>
            {active && (
                <div className="absolute inset-0 grid place-items-center">
                    <div className={tooltipClass}>
                        <p className="text-xs text-slate-600">{active.label}</p>
                        <p className="text-sm font-semibold text-slate-900">{formatNumber(active.value)} ({percent(active.value, total)}%)</p>
                    </div>
                </div>
            )}
        </div>
    )
}

// Column chart: dashed gridlines, value axis on the left, one rounded bar per group (the largest highlighted).
// Hovering a column shows its numbers above the bar.
function Columns({ items, total, top }) {
    const [active, setActive] = useState(null)
    const axis = niceAxis(Math.max(0, ...items.map((item) => item.value)))
    const ticks = Array.from({ length: 5 }, (_, i) => axis.step * (4 - i))

    return (
        <div className="flex h-full flex-col">
            <div className="flex min-h-0 flex-1">
                <div className="flex w-11 shrink-0 flex-col justify-between pr-2 text-right text-xs tabular-nums text-slate-500">
                    {ticks.map((t) => <span key={t} className="-my-2 leading-4">{compact(t)}</span>)}
                </div>
                <div className="relative flex-1" onMouseLeave={() => setActive(null)}>
                    <div className="absolute inset-0 flex flex-col justify-between">
                        {ticks.map((t) => <span key={t} className="border-t border-dashed border-slate-200" />)}
                    </div>
                    <div className="absolute inset-0 flex items-end">
                        {items.map((item) => (
                            <div key={item.label} className={`relative flex h-full flex-1 items-end justify-center px-1 ${active === item ? 'bg-slate-100' : ''}`}
                                onMouseEnter={() => setActive(item)}
                            >
                                <span className="w-full max-w-13 rounded-lg" style={{ height: `${(item.value / axis.top) * 100}%`, background: item === top ? BAR_TOP : BAR }} />
                                {active === item && (
                                    <div className={`${tooltipClass} absolute left-1/2 z-10 -translate-x-1/2 whitespace-nowrap`} style={{ bottom: `calc(${(item.value / axis.top) * 100}% + 8px)` }}>
                                        <p className="text-xs text-slate-600">{item.label}</p>
                                        <p className="text-sm font-semibold text-slate-900">Records: {formatNumber(item.value)} ({percent(item.value, total)}%)</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="ml-11 flex pt-2 text-xs text-slate-500">
                {items.map((item) => <span key={item.label} className="flex-1 text-center">{item.label}</span>)}
            </div>
            <p className="ml-11 mt-3 text-center text-xs text-slate-400">Age (years)</p>
        </div>
    )
}

function ChartCard({ title, subtitle, icon: Icon, state, onRetry, empty, children }) {
    return (
        <div className={`${cardClass} p-6`}>
            <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
                    <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-500"><Icon size={20} /></span>
            </div>
            <StatusPanel status={state.status} error={state.error} onRetry={onRetry} empty={state.status === 'success' && empty}>
                {children}
            </StatusPanel>
        </div>
    )
}

export function GenderCard({ state, onRetry }) {
    const items = state.data?.gender ?? []
    const total = sum(items)
    const colored = items.map((item, i) => ({
        ...item,
        color: GENDER_COLORS[item.label.toLowerCase()] ?? FALLBACK_COLORS[i % FALLBACK_COLORS.length],
    }))

    return (
        <ChartCard title="Gender distribution" subtitle="Community composition by gender" icon={Users} state={state} onRetry={onRetry} empty={items.length === 0}>
            {/* The donut is decorative; the legend list below carries the same numbers as text */}
            <div aria-hidden="true" className="h-72">
                <Donut items={colored} total={total} />
            </div>

            <ul className="mt-6 space-y-3">
                {colored.map((item) => (
                    <li key={item.label} className="flex items-center gap-3 text-sm">
                        <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: item.color }} />
                        <span className="flex-1 text-slate-600">{item.label}</span>
                        <span className="font-semibold tabular-nums text-slate-900">{formatNumber(item.value)}</span>
                        <span className="w-16 rounded-md bg-slate-50 py-1 text-center text-xs tabular-nums text-slate-500">{percent(item.value, total)}%</span>
                    </li>
                ))}
            </ul>
        </ChartCard>
    )
}

export function AgeCard({ state, onRetry }) {
    const items = state.data?.age ?? []
    const total = sum(items)
    const top = items.reduce((best, item) => (!best || item.value > best.value ? item : best), null)

    return (
        <ChartCard title="Age group analysis" subtitle={`Distribution across ${items.length} age groups`} icon={BarChart3} state={state} onRetry={onRetry} empty={items.length === 0}>
            {top && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-100 bg-emerald-50/50 px-5 py-4">
                    <div>
                        <p className="text-xs text-slate-500">Largest age group</p>
                        <p className="mt-1 text-3xl font-bold text-emerald-900">
                            {top.label} <span className="text-sm font-normal text-slate-500">years</span>
                        </p>
                    </div>
                    <span className="rounded-md bg-emerald-100/70 px-2.5 py-1 text-xs text-emerald-800">{percent(top.value, total)}% of records</span>
                </div>
            )}

            <div aria-hidden="true" className="mt-6 h-72">
                <Columns items={items} total={total} top={top} />
            </div>

            {/* Text alternative for screen readers */}
            <table className="sr-only">
                <caption>Records by age group</caption>
                <thead><tr><th scope="col">Age group (years)</th><th scope="col">Records</th><th scope="col">Share</th></tr></thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.label}><th scope="row">{item.label}</th><td>{formatNumber(item.value)}</td><td>{percent(item.value, total)}%</td></tr>
                    ))}
                </tbody>
            </table>
        </ChartCard>
    )
}