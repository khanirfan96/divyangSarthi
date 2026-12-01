import { AlertCircle, Inbox } from 'lucide-react'

export default function StatusPanel({ status, error, onRetry, empty = false, children }) {
  if (status === 'loading') return <div role="status" aria-live="polite" className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
    <div className="flex items-center justify-between"><div className="h-3.5 w-24 rounded bg-slate-200" /><div className="h-9 w-9 rounded-xl bg-slate-200" /></div>
    <div className="mt-5 h-8 w-32 rounded bg-slate-200" />
    <div className="mt-3 h-3 w-16 rounded bg-slate-100" />
    <span className="sr-only">Loading data…</span>
  </div>

  if (status === 'error') return <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50/70 p-4 text-sm text-red-700">
    <span className="flex items-center gap-2"><AlertCircle size={18} className="shrink-0" />{error}</span>
    <button onClick={onRetry} className="rounded-lg bg-red-600 px-3.5 py-2 font-medium text-white shadow-sm transition hover:bg-red-700 active:scale-95">Retry</button>
  </div>

  if (empty) return <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center text-sm text-slate-500">
    <Inbox size={26} className="text-slate-400" />
    No data available for this selection.
  </div>

  return children
}