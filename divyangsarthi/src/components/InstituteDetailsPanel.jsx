import { useDialog } from '../hooks/useDialog'
import { X } from 'lucide-react'

const dash = <span className="text-slate-300">—</span>

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-xs font-medium text-slate-500">{label}</dt>
      <dd className="mt-0.5 wrap-break-word text-sm text-slate-800">{children}</dd>
    </div>
  )
}

const PhoneLink = ({ value }) =>
  value ? <a href={`tel:${value}`} className="font-medium tabular-nums text-indigo-600 hover:underline">{value}</a> : dash

export default function InstituteDetailsPanel({ institute, onClose }) {
  const closeRef = useDialog({ onClose })

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${institute.name} details`}
        onClick={(event) => event.stopPropagation()}
        className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-5">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">{institute.state}</p>
            <h2 className="mt-1 text-lg font-bold leading-snug text-slate-900">{institute.name}</h2>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close details" className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        <dl className="flex-1 space-y-5 overflow-y-auto p-5">
          <Detail label="District">{institute.district || dash}</Detail>
          <Detail label="Email">
            {institute.email ? <a href={`mailto:${institute.email}`} className="break-all text-indigo-600 hover:underline">{institute.email}</a> : dash}
          </Detail>
          <Detail label="Contact number"><PhoneLink value={institute.contactNumber} /></Detail>
          <Detail label="Institute mobile"><PhoneLink value={institute.instituteMobile} /></Detail>
        </dl>
      </aside>
    </div>
  )
}