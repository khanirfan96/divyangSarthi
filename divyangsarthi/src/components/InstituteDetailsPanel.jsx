import Modal from './Modal'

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
  return (
    <Modal side size="max-w-sm" eyebrow={institute.state} title={institute.name} onClose={onClose}>
      <dl className="flex-1 space-y-5 overflow-y-auto p-5">
        <Detail label="District">{institute.district || dash}</Detail>
        <Detail label="Email">
          {institute.email ? <a href={`mailto:${institute.email}`} className="break-all text-indigo-600 hover:underline">{institute.email}</a> : dash}
        </Detail>
        <Detail label="Contact number"><PhoneLink value={institute.contactNumber} /></Detail>
        <Detail label="Institute mobile"><PhoneLink value={institute.instituteMobile} /></Detail>
      </dl>
    </Modal>
  )
}