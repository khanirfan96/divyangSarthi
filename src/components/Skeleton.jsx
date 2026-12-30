// Grey pulsing placeholder shown while data loads. Hidden from screen readers; announce loading separately.
// className sets size/spacing; `rounded` and `color` replace the default corner and colour.
export default function Skeleton({ className = '', rounded = 'rounded', color = 'bg-slate-200' }) {
  return <span aria-hidden="true" className={`block animate-pulse ${rounded} ${color} ${className}`} />
}
