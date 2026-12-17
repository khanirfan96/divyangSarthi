import { ArrowDown } from 'lucide-react'
import PageBanner from './PageBanner'
import BackButton from './BackButton'

// Building blocks of the text pages under the menu (About Divyang-SARTHI, About MANUU, ...)

// Navy title banner, then a centred column that starts with a back button
export default function InfoPage({ title, children }) {
    return (
        <div>
            <PageBanner title={title} />
            <div className="mx-auto max-w-260 px-4 pt-6 sm:px-6">
                <BackButton />
                {children}
            </div>
        </div>
    )
}

// Small uppercase label above a heading, with an orange dot (light: on a dark background)
export function Eyebrow({ light = false, children }) {
    return (
        <p className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] ${light ? 'text-blue-100' : 'text-slate-700'}`}>
            {!light && <span className="h-1.5 w-1.5 rounded-full bg-orange-600" aria-hidden="true" />}{children}
        </p>
    )
}

// Highlighted words inside body text
export function B({ children }) {
    return <strong className="font-semibold text-slate-800">{children}</strong>
}

// Body text: one or more paragraphs
export function Prose({ className = '', children }) {
    return <div className={`space-y-4 text-sm leading-relaxed text-slate-600 sm:text-[15px] ${className}`}>{children}</div>
}

// Dark button that scrolls down to a section on the same page (the target needs scroll-mt-20 to clear the sticky menu)
export function JumpLink({ to, children }) {
    return (
        <a href={`#${to}`} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0f1a33] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1d2d52]">
            {children}<ArrowDown size={16} aria-hidden="true" />
        </a>
    )
}
