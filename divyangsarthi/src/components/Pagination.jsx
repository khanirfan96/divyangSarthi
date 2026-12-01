import { ChevronLeft, ChevronRight } from 'lucide-react'
import { buttonClass } from '../constant/constant'

export default function Pagination({ page, totalPages, hasNext, disabled = false, onChange }) {
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
      <button type="button" className={buttonClass} disabled={disabled || page <= 1} onClick={() => onChange(page - 1)}>
        <ChevronLeft size={16} />Previous
      </button>
      <span aria-live="polite" className="text-sm text-slate-500">
        Page <strong className="text-slate-800">{page}</strong>{totalPages ? <> of <strong className="text-slate-800">{totalPages}</strong></> : null}
      </span>
      <button type="button" className={buttonClass} disabled={disabled || !hasNext} onClick={() => onChange(page + 1)}>
        Next<ChevronRight size={16} />
      </button>
    </nav>
  )
}