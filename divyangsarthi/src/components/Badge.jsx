import { BADGE_TONES } from '../constant/constant'

// Small coloured pill, e.g. <Badge tone="emerald">1,234 views</Badge>.
// tone: indigo | emerald | amber | slate | plain. size: 'sm' (py-0.5) or 'md' (py-1).
export default function Badge({ tone = 'slate', size = 'sm', className = '', children }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 text-xs font-medium ring-1 ${size === 'md' ? 'py-1' : 'py-0.5'} ${BADGE_TONES[tone] ?? BADGE_TONES.slate} ${className}`}>
      {children}
    </span>
  )
}
