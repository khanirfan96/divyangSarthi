import { AlertCircle, Inbox, RefreshCw } from 'lucide-react'
import { buttonClass, cardClass } from '../constant/constant'

export default function StatusPanel({ status, error, onRetry, empty = false, children }) {
  if (status === 'loading') return <div role="status" aria-live="polite" className={`${cardClass} animate-pulse p-5`}>
    <div className="flex items-center justify-between"><div className="h-3.5 w-24 rounded bg-slate-200" /><div className="h-9 w-9 rounded-xl bg-slate-200" /></div>
    <div className="mt-5 h-8 w-32 rounded bg-slate-200" />
    <div className="mt-3 h-3 w-16 rounded bg-slate-100" />
    <span className="sr-only">Loading data…</span>
  </div>

  if (status === 'error') return <div role="alert" className="flex flex-col items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50/60 p-8 text-center text-sm">
    <AlertCircle size={26} className="text-rose-500" aria-hidden="true" />
    <p className="font-medium text-rose-800">Could not load this data.</p>
    {error && <p className="text-xs text-rose-600">{error}</p>}
    {onRetry && (
      <button type="button" onClick={onRetry} className={`${buttonClass} mt-2`}>
        <RefreshCw size={15} aria-hidden="true" />Try again
      </button>
    )}
  </div>

  if (empty) return <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center text-sm text-slate-500">
    <Inbox size={26} className="text-slate-400" />
    No data available for this selection.
  </div>

  return children
}
