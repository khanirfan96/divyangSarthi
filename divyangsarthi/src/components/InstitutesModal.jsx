import { ChevronRight } from 'lucide-react'
import Modal from './Modal'
import { formatNumber } from '../utils'

export default function InstitutesModal({ state, selectedId, onSelect, onClose }) {
  const count = state.institutes.length

  return (
    // the side panel stacked on top handles Escape while an institute is open
    <Modal eyebrow={state.name} title={`${count} ${count === 1 ? 'institute' : 'institutes'}`} size="max-w-5xl" onClose={onClose} closeOnEscape={!selectedId}>
      <dl className="grid shrink-0 grid-cols-2 gap-2 border-b border-slate-100 bg-slate-50/60 p-4 sm:grid-cols-4 lg:grid-cols-7">
        {state.details.map(({ label, value }) => (
          <div key={label} className="rounded-lg bg-white px-3 py-2 ring-1 ring-slate-100">
            <dt className="truncate text-[11px] font-medium text-slate-500" title={label}>{label}</dt>
            <dd className="text-base font-bold tabular-nums text-slate-900">{formatNumber(value)}</dd>
          </div>
        ))}
      </dl>

      {count === 0 ? (
        <p className="p-8 text-center text-sm text-slate-500">No institutes listed for this state.</p>
      ) : (
        <ul className="divide-y divide-slate-100 overflow-y-auto">
          {state.institutes.map((institute) => (
            <li key={institute.id}>
              <button type="button" onClick={() => onSelect(institute.id)} className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition hover:bg-indigo-50/50">
                <span className="min-w-0">
                  <span className="block truncate font-medium text-slate-900">{institute.name}</span>
                  {institute.district && <span className="block truncate text-xs text-slate-500">{institute.district}</span>}
                </span>
                <ChevronRight size={18} className="shrink-0 text-slate-400" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Modal>
  )
}