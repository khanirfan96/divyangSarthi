import { useId, useMemo, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, ChevronDown, ChevronRight, Info } from 'lucide-react'
import { COLLABORATION_COLUMNS as COLUMNS } from '../constant/constant'
import { formatNumber } from '../utils'

// Each number column sorts highest first, then lowest first, then back to A-Z by state
const NEXT_DIRECTION = { none: 'desc', desc: 'asc', asc: 'none' }
const SORT_ICON = { none: ChevronDown, desc: ArrowDown, asc: ArrowUp }
const SORT_ACTION = { none: 'Sort by highest', desc: 'Sort by lowest', asc: 'Back to alphabetical order' }

/**
 * State-wise table of the Collaboration page.
 *  rows    normalizeStates rows: { id, name, institutes: [...], metrics: { institutes, professionals, parents, pwids } }
 *  onOpen  (rowId) => void: opens the state's institutes (the count button and "Contact details" both do this)
 */
export default function CollaborationTable({ rows, onOpen }) {
    const [stateId, setStateId] = useState('') // '' = all states
    const [sort, setSort] = useState({ key: null, direction: 'none' })
    const filterId = useId()

    const alphabetical = useMemo(() => [...rows].sort((a, b) => a.name.localeCompare(b.name)), [rows])
    const shown = useMemo(() => {
        const list = stateId ? alphabetical.filter((row) => row.id === stateId) : alphabetical
        if (sort.direction === 'none') return list
        const factor = sort.direction === 'desc' ? -1 : 1
        return [...list].sort((a, b) => factor * (a.metrics[sort.key] - b.metrics[sort.key]))
    }, [alphabetical, stateId, sort])

    const totals = useMemo(() => Object.fromEntries(COLUMNS.map(({ key }) => [key, rows.reduce((total, row) => total + row.metrics[key], 0)])), [rows])
    const directionOf = (key) => (sort.key === key ? sort.direction : 'none')
    const toggle = (key) => {
        const next = NEXT_DIRECTION[directionOf(key)]
        setSort(next === 'none' ? { key: null, direction: 'none' } : { key, direction: next })
    }

    const cell = 'px-4 py-3.5 text-center tabular-nums'
    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                    <label htmlFor={filterId} className="text-xs font-semibold text-slate-600">Filter by state</label>
                    <select id={filterId} value={stateId} onChange={(event) => setStateId(event.target.value)}
                        className="w-56 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    >
                        <option value="">All States</option>
                        {alphabetical.map((row) => <option key={row.id} value={row.id}>{row.name}</option>)}
                    </select>
                </div>
                <p aria-live="polite" className="text-xs text-slate-500">{shown.length} {shown.length === 1 ? 'region' : 'regions'}</p>
            </div>

            <div tabIndex={0} role="region" aria-label="State statistics, scroll to see all rows" className="mt-4 max-h-115 overflow-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-180 text-sm">
                    <caption className="sr-only">Institutes, professionals, parents and persons with intellectual disabilities by state</caption>
                    <thead className="sticky top-0 z-10 bg-[#eef3fa] text-xs font-semibold text-slate-700">
                        <tr>
                            <th scope="col" className="px-4 py-3.5 text-left">States</th>
                            {COLUMNS.map(({ key, label }) => {
                                const direction = directionOf(key)
                                const Icon = SORT_ICON[direction]
                                return (
                                    <th key={key} scope="col" aria-sort={direction === 'none' ? 'none' : direction === 'desc' ? 'descending' : 'ascending'} className="px-4 py-3.5 text-center">
                                        <button type="button" onClick={() => toggle(key)} aria-label={`${label}: ${SORT_ACTION[direction]}`}
                                            className={`inline-flex items-center gap-1.5 rounded px-1 hover:text-blue-800 ${direction !== 'none' ? 'text-blue-800' : ''}`}
                                        >
                                            {label}<Icon size={14} aria-hidden="true" />
                                        </button>
                                    </th>
                                )
                            })}
                            <th scope="col" className="px-4 py-3.5 text-center">Details</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {shown.map((row) => (
                            <tr key={row.id} className="transition-colors odd:bg-white even:bg-slate-50/60 hover:bg-blue-50/40">
                                <th scope="row" className="px-4 py-3.5 text-left text-[13px] font-semibold text-slate-800">{row.name}</th>
                                <td className={cell}>
                                    <button type="button" onClick={() => onOpen(row.id)} aria-label={`View ${row.metrics.institutes} institutes in ${row.name}`}
                                        className="inline-flex min-w-11 items-center justify-center gap-1 rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-xs font-bold text-blue-800 transition hover:bg-blue-100"
                                    >
                                        {formatNumber(row.metrics.institutes)}<ChevronRight size={13} aria-hidden="true" />
                                    </button>
                                </td>
                                {COLUMNS.slice(1).map(({ key }) => <td key={key} className={`${cell} text-slate-700`}>{formatNumber(row.metrics[key])}</td>)}
                                <td className={cell}>
                                    <button type="button" onClick={() => onOpen(row.id)} aria-label={`Contact details of institutes in ${row.name}`}
                                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-800"
                                    >
                                        Contact details<ArrowUpRight size={13} aria-hidden="true" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                    {/* Totals of all states; hidden while one state is picked (it would repeat that row) */}
                    {!stateId && (
                        <tfoot className="sticky bottom-0 bg-[#eef3fa] text-sm font-bold text-slate-900">
                            <tr>
                                <th scope="row" className="px-4 py-3.5 text-left">Total</th>
                                {COLUMNS.map(({ key }) => <td key={key} className={cell}>{formatNumber(totals[key])}</td>)}
                                <td className={cell} aria-label="Not applicable">-</td>
                            </tr>
                        </tfoot>
                    )}
                </table>
            </div>

            <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                <Info size={14} aria-hidden="true" />Select an institute count or contact details to explore the institutes in a region.
            </p>
        </div>
    )
}
