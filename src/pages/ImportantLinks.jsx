import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import InfoPage from '../components/InfoPage'
import Modal from '../components/Modal'
import { IMPORTANT_LINKS } from '../constant/constant'

const hostname = (url) => new URL(url).hostname.replace(/^www\./, '')

function LinkCard({ link, onOpen }) {
    // Plain clicks ask first; Ctrl/Shift/middle clicks open straight away as usual
    const onClick = (event) => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        onOpen(link)
    }

    return (
        <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClick}
            aria-label={`Visit ${link.title} (opens an external website after confirmation)`}
            className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
        >
            <div className="flex items-start justify-between gap-3">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-slate-200 bg-white shadow-sm">
                    <img src={link.logo} alt="" width="56" height="56" loading="lazy" decoding="async" className="h-12 w-12 object-contain" />
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-medium text-slate-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
                    External resource
                </span>
            </div>
            <h2 className="mt-5 text-[15px] font-bold leading-snug text-[#0f1a33]">{link.title}</h2>
            <p className="mb-5 mt-3 line-clamp-4 text-xs leading-relaxed text-slate-600">{link.desc}</p>
            <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-200 pt-3.5" aria-hidden="true">
                <span className="truncate text-[11px] text-slate-500">{hostname(link.url)}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-[11px] font-semibold text-blue-900 transition group-hover:bg-blue-100">
                    Visit website <ArrowUpRight size={14} />
                </span>
            </div>
        </a>
    )
}

// Menu -> Important Links: government bodies and partner organisations
export default function ImportantLinks() {
    const [pending, setPending] = useState(null) // the link waiting for confirmation
    const close = () => setPending(null)

    return (
        <InfoPage title="Important Links">
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {IMPORTANT_LINKS.map((link) => (
                    <li key={link.name}><LinkCard link={link} onOpen={setPending} /></li>
                ))}
            </ul>

            {pending && (
                <Modal title="External link" onClose={close} size="max-w-md">
                    <div className="p-5">
                        <p className="text-sm leading-relaxed text-slate-600">
                            You are about to leave this website and open <span className="font-semibold text-slate-800">{hostname(pending.url)}</span> in a new tab. Do you want to proceed?
                        </p>
                        <div className="mt-5 flex justify-end gap-2">
                            <button type="button" onClick={close} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
                                Cancel
                            </button>
                            <a href={pending.url} target="_blank" rel="noopener noreferrer" onClick={close}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0f1a33] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1b2c52]"
                            >
                                Proceed <ArrowUpRight size={16} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </Modal>
            )}
        </InfoPage>
    )
}
