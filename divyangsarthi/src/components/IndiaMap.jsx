import { useMemo, useState } from 'react'
import india from '@svg-maps/india' // CC BY 4.0, https://github.com/VictorCazanave/svg-maps
import { MAP_BANDS, MAP_LABEL_POSITIONS, MAP_REGION_STATES } from '../constant/constant'
import { formatNumber } from '../utils'

// Centre of a region's largest piece (islands and enclaves are separate pieces of one path).
// The map's paths only use m/M, l/L and z, so a small walker is enough.
function pathCentre(d) {
    const tokens = d.match(/[MmLlZz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? []
    const pieces = []
    let piece = null, command = 'M', x = 0, y = 0, startX = 0, startY = 0
    for (let i = 0; i < tokens.length;) {
        const token = tokens[i]
        if (/^[MmLlZz]$/.test(token)) { // a command (not just "has a letter": numbers like 10e-4 contain an "e")
            command = token
            i++
            if (command === 'z' || command === 'Z') { x = startX; y = startY }
            continue
        }
        const dx = Number(token), dy = Number(tokens[i + 1])
        i += 2
        const relative = command === command.toLowerCase()
        x = relative ? x + dx : dx
        y = relative ? y + dy : dy
        if (command === 'm' || command === 'M') {
            piece = { minX: x, maxX: x, minY: y, maxY: y }
            pieces.push(piece)
            startX = x; startY = y
            command = relative ? 'l' : 'L' // further pairs after a move are lines
        } else {
            piece.minX = Math.min(piece.minX, x); piece.maxX = Math.max(piece.maxX, x)
            piece.minY = Math.min(piece.minY, y); piece.maxY = Math.max(piece.maxY, y)
        }
    }
    const area = (p) => (p.maxX - p.minX) * (p.maxY - p.minY)
    const largest = pieces.reduce((best, p) => (area(p) > area(best) ? p : best), pieces[0])
    return { x: (largest.minX + largest.maxX) / 2, y: (largest.minY + largest.maxY) / 2 }
}

// The two halves of the merged UT share one label; long names get two lines
const LABEL_LINES = { dn: ['Dadra and Nagar Haveli', 'and Daman and Diu'], dd: [] }

const REGIONS = india.locations.map((location) => ({
    ...location,
    states: MAP_REGION_STATES[location.id] ?? [location.name.toLowerCase()],
    label: MAP_LABEL_POSITIONS[location.id] ?? pathCentre(location.path),
    lines: LABEL_LINES[location.id] ?? [location.name],
}))

const bandFor = (count) => MAP_BANDS.find((band) => count >= band.min) ?? MAP_BANDS.at(-1)

// Defaults: the Collaboration page (institutes per state, banded colours, click to see the institutes)
const institutesOf = (row) => row.metrics.institutes
const bandColour = (count) => bandFor(count).color

function InstituteTip({ rows }) {
    return (
        <>
            {rows.map((row) => (
                <dl key={row.id} className="space-y-1 [&+&]:mt-2 [&+&]:border-t [&+&]:border-slate-100 [&+&]:pt-2">
                    <dt className="mb-1 font-semibold text-slate-900">{row.name}</dt>
                    {[['Institutes', 'institutes'], ['Professionals', 'professionals'], ['Parents', 'parents'], ['PwIDs', 'pwids']].map(([label, key]) => (
                        <div key={key} className="flex justify-between text-slate-600"><span>{label}</span><span className="font-semibold tabular-nums text-slate-900">{formatNumber(row.metrics[key])}</span></div>
                    ))}
                </dl>
            ))}
            <p className="mt-2 text-[11px] text-slate-400">Click to see the institutes</p>
        </>
    )
}

function BandLegend() {
    return (
        <ul aria-label="Map colours" className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            {MAP_BANDS.map((band) => (
                <li key={band.label} className="flex items-center gap-2">
                    <span className="h-3.5 w-3.5 rounded-sm border border-black/5" style={{ background: band.color }} aria-hidden="true" />{band.label}
                </li>
            ))}
        </ul>
    )
}

/**
 * India coloured by a number per state. Hover shows a tooltip; click (optional) calls onSelect.
 *  rows       [{ id (lower-case state name), name, ... }]
 *  onSelect   (rowId) => void, optional
 *  metric    row => number to colour by (default: institutes)
 *  colourFor  (total) => CSS colour (default: the institute bands)
 *  Tip        component given { rows } of the hovered region
 *  legend     element under the map (null for none)
 *  label      what the picture shows, for screen readers
 * The map is a picture for mouse users; each page also lists the same numbers as text.
 */
export default function IndiaMap({
    rows, onSelect, metric = institutesOf, colourFor = bandColour, Tip = InstituteTip, legend = <BandLegend />,
    label = 'Map of India coloured by the number of institutes in each state. The state table on this page lists the same numbers.',
}) {
    const [hover, setHover] = useState(null) // { region, x, y } in px inside the frame

    const regions = useMemo(() => {
        const byId = new Map(rows.map((row) => [row.id, row]))
        return REGIONS.map((region) => {
            const matched = region.states.map((s) => byId.get(s)).filter(Boolean)
            const count = matched.reduce((total, row) => total + metric(row), 0)
            return { ...region, rows: matched, count, colour: colourFor(count) }
        })
    }, [rows, metric, colourFor])

    const track = (region) => (event) => {
        const frame = event.currentTarget.closest('[data-map-frame]').getBoundingClientRect()
        setHover({ region, x: event.clientX - frame.left, y: event.clientY - frame.top, width: frame.width })
    }

    return (
        <div>
            <div data-map-frame className="relative mx-auto max-w-140" onMouseLeave={() => setHover(null)}>
                <svg viewBox={india.viewBox} className="block h-auto w-full" role="img" aria-label={label}>
                    {/* Thick dark copy underneath draws the outer border of the country */}
                    <g aria-hidden="true" fill="none" stroke="#24344d" strokeWidth="3" strokeLinejoin="round">
                        {regions.map((r) => <path key={r.id} d={r.path} />)}
                    </g>
                    <g aria-hidden="true">
                        {regions.map((r) => {
                            const clickable = onSelect && r.rows.length > 0
                            return (
                                <path key={r.id} d={r.path} fill={r.colour} stroke="#ffffff" strokeWidth="0.8" strokeLinejoin="round"
                                    className={`transition-[filter] ${r.rows.length ? 'hover:brightness-90' : ''} ${clickable ? 'cursor-pointer' : ''} ${hover?.region.id === r.id ? 'brightness-90' : ''}`}
                                    onMouseMove={track(r)} onClick={clickable ? () => onSelect(r.rows[0].id) : undefined}
                                />
                            )
                        })}
                    </g>
                    {/* Names are too small to read on phones, so they start at sm */}
                    <g aria-hidden="true" pointerEvents="none" className="max-sm:hidden" fontSize="7.5" fill="#1e293b" textAnchor="middle">
                        {regions.filter((r) => r.lines.length).map((r) => (
                            <g key={r.id}>
                                <circle cx={r.label.x} cy={r.label.y} r="1.5" fill="#475569" />
                                {r.lines.map((line, i) => <text key={line} x={r.label.x} y={r.label.y - 3 - (r.lines.length - 1 - i) * 8}>{line}</text>)}
                            </g>
                        ))}
                    </g>
                </svg>

                {hover && hover.region.rows.length > 0 && (
                    <div className="pointer-events-none absolute z-10 w-52 rounded-xl border border-slate-200 bg-white p-3 text-xs shadow-lg"
                        style={{ left: Math.max(0, Math.min(hover.x + 14, hover.width - 216)), top: hover.y + 14 }}
                    >
                        <Tip rows={hover.region.rows} />
                    </div>
                )}
            </div>

            {legend}
        </div>
    )
}
