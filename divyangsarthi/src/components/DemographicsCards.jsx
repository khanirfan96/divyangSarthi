import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BarChart3, Users } from 'lucide-react'
import StatusPanel from './StatusPanel'
import { formatNumber } from '../utils'
import { cardClass } from '../constant/constant'

const GENDER_COLORS = { male: '#c7dff4', female: '#f8dfc8', other: '#ddd6f3' }
const FALLBACK_COLORS = ['#c9e8d6', '#fbe7a8', '#f5c6d0', '#cfd8dc']
const BAR = '#c7dff4'
const BAR_TOP = '#c3e6d4'
const tick = { fontSize: 12, fill: '#64748b' }

const sum = (items) => items.reduce((total, item) => total + item.value, 0)
const percent = (value, total) => (total ? ((value / total) * 100).toFixed(2) : '0.00')
const compact = (v) => (v >= 1000 ? `${v / 1000}k` : v)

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
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={colored} dataKey="value" nameKey="label" innerRadius="78%" outerRadius="100%" startAngle={90} endAngle={-270} paddingAngle={2} stroke="none">
                            {colored.map((item) => <Cell key={item.label} fill={item.color} />)}
                        </Pie>
                        <Tooltip
                            formatter={(value, name) => [`${formatNumber(value)} (${percent(value, total)}%)`, name]}
                            contentStyle={{
                                backgroundColor: '#ffffff',
                                border: '1px solid #e2e8f0',
                                borderRadius: 12,
                                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.12)',
                                padding: '8px 12px',
                            }}
                            itemStyle={{ color: '#0f172a', fontWeight: 600, fontSize: 13 }}
                            labelStyle={{ color: '#475569', fontSize: 12 }}
                        />
                    </PieChart>
                </ResponsiveContainer>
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
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={items} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
                        <CartesianGrid vertical={false} strokeDasharray="4 4" stroke="#e2e8f0" />
                        <XAxis
                            dataKey="label"
                            tickLine={false}
                            axisLine={false}
                            tick={tick}
                            height={44}
                            label={{ value: 'Age (years)', position: 'insideBottom', offset: -4, fill: '#94a3b8', fontSize: 12 }}
                        />
                        <YAxis tickLine={false} axisLine={false} tick={tick} width={44} tickFormatter={compact} />
                        <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(value) => [`${formatNumber(value)} (${percent(value, total)}%)`, 'Records']} />
                        <Bar dataKey="value" radius={8} maxBarSize={52}>
                            {items.map((item) => <Cell key={item.label} fill={item === top ? BAR_TOP : BAR} />)}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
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