import { ChevronRight, X } from 'lucide-react'
import { formatNumber } from './utils'
import { useDialog } from '../hooks/useDialog'

export default function InstitutesModal({ state, selectedId, onSelect, onClose }) {

  const count = state.institutes.length
  const closeRef = useDialog({ onClose, closeOnEscape: !selectedId })

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Institutes in ${state.name}`}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">{state.name}</p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">{count} {count === 1 ? 'institute' : 'institutes'}</h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        <dl className="grid grid-cols-2 gap-2 border-b border-slate-100 bg-slate-50/60 p-4 sm:grid-cols-4">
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
                <button
                  type="button"
                  onClick={() => onSelect(institute.id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition hover:bg-indigo-50/50"
                >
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
      </div>
    </div>
  )
}