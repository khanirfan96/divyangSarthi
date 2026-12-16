import { useState } from 'react'
import { ChevronDown, Mail, Phone, Users } from 'lucide-react'
import Skeleton from './Skeleton'
import { FOOTER, FOOTER_BADGES, FOOTER_POLICIES, FOOTER_QUICK_LINKS, FOOTER_SOCIAL } from '../constant/constant'
import { useVisitorStats } from '../hooks/usePublicData'
import SocialIcon from './SocialIcon'

export default function SiteFooter() {
    return (
        <footer className="mx-auto w-full">
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-slate-950 via-[#0f1a33] to-[#1a2a4a] px-5 py-10 text-white sm:px-10">
                <FooterWaves />

                <div className="relative mx-auto max-w-260">
                    <div className="grid gap-10 md:grid-cols-[1.4fr_0.6fr_1.2fr]">
                        <div className="flex flex-col gap-8">
                            <img {...FOOTER.logo} sizes="110px" alt="Divyang SARTHI" loading="lazy" decoding="async" className="h-16 w-auto self-start" />
                            <p className="text-sm text-slate-200">{FOOTER.tagline}</p>
                        </div>

                        <nav aria-label="Quick links">
                            <h2 className="mb-4 text-base font-semibold">Quick Links</h2>
                            <ul className="flex flex-col gap-3 text-xs font-semibold">
                                {FOOTER_QUICK_LINKS.map((link) => <QuickLink key={link.label} link={link} />)}
                            </ul>
                        </nav>

                        <div>
                            <h2 className="mb-4 text-base font-semibold">Contact Us</h2>
                            <address className="flex flex-col gap-3 text-sm not-italic text-slate-100">
                                <p>{FOOTER.address[0]} {FOOTER.address[1]}</p>
                                <p className="flex items-center gap-3"><Mail className="h-4 w-4 shrink-0" aria-hidden="true" />{FOOTER.email}</p>
                                <a href={`tel:${FOOTER.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 hover:text-yellow-300"><Phone className="h-4 w-4 shrink-0" aria-hidden="true" />{FOOTER.phone}</a>
                                <p>{FOOTER.timing}</p>
                            </address>
                            <ul className="mt-5 flex gap-4">
                                {FOOTER_SOCIAL.map(({ key, label, href }) => (
                                    <li key={key}>
                                        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-8 w-8 place-items-center rounded-md transition hover:bg-white/10">
                                            <SocialIcon name={key} />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="my-10 flex items-center">
                        <span className="hidden h-px flex-1 bg-white/80 md:block" />
                        <p className="rounded-full bg-white px-6 py-2.5 text-center text-xs font-semibold text-slate-900 sm:text-sm">{FOOTER.credit}</p>
                        <span className="hidden h-px flex-1 bg-white/80 md:block" />
                    </div>

                    <div className="flex flex-col items-center gap-4 text-center text-sm">
                        <p className="font-semibold">Web Information Manager (WIM): <a href={FOOTER.wim.href} className="font-normal text-yellow-300 hover:underline">{FOOTER.wim.label}</a></p>

                        <nav aria-label="Website policies" className="max-w-4xl leading-relaxed">
                            <span className="font-semibold">Website Policies : </span>
                            {FOOTER_POLICIES.map((p, i) => (
                                // the spaces around "|" let the line wrap between links (without them the whole list is one unbreakable word on phones)
                                <span key={p.href}>{i > 0 && <> <span className="mx-0.5 text-white" aria-hidden="true">|</span> </>}<a href={p.href} className="text-yellow-300 hover:underline">{p.label}</a></span>
                            ))}
                        </nav>

                        <ul className="flex gap-2">
                            {FOOTER_BADGES.map((b) => (
                                <li key={b.href}>
                                    <a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.label} className="block rounded-md bg-white p-1.5">
                                        {/* Both badges are 4:1; the size attributes keep the link 96x24 even before the lazy image loads */}
                                        <img src={b.image} alt={b.label} loading="lazy" width="96" height="24" className="h-6 w-auto" />
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-4 text-xs">Please note that since the system is currently in its <strong className="text-yellow-300">Beta version</strong>, there may be some bugs.</p>
                        <VisitorCounter />
                        <p className="text-xs font-semibold">Last Updated: <span className="font-normal text-yellow-300">{FOOTER.lastUpdated}</span></p>
                    </div>
                </div>
            </div>
            <p className="py-3 text-center text-xs text-slate-600">{FOOTER.copyright}</p>
        </footer>
    )
}

function QuickLink({ link }) {
    const [open, setOpen] = useState(false)
    if (!link.children) return <li><a href={link.href} className="hover:text-yellow-300">{link.label}</a></li>
    return (
        <li>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex items-center gap-1.5 hover:text-yellow-300">
                {link.label}
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {open && (
                <ul className="mt-2 flex flex-col gap-2 pl-3 font-normal text-slate-200">
                    {link.children.map((c) => <li key={c.href}><a href={c.href} className="hover:text-yellow-300">{c.label}</a></li>)}
                </ul>
            )}
        </li>
    )
}

function VisitorCounter() {
    const visitor = useVisitorStats()
    const total = visitor.data?.data?.allTime?.totalVisitors
    // A successful response without the total counts as an error too, so the skeleton never spins forever
    if (visitor.status === 'error' || (visitor.status === 'success' && total == null)) return <p className="text-xs text-slate-300">Unable to load visitor stats</p>
    return (
        <p className="flex items-center gap-2 text-xs">
            <Users className="h-4 w-4 text-yellow-300" aria-hidden="true" />
            Total Visitors:
            {total == null ? (
                <>
                    <span className="sr-only">Loadingâ€¦</span>
                    <Skeleton key="loading" className="h-4 w-14" color="bg-white/20" />
                </>
            ) : (
                <>
                    {/* A plain <span> can't carry aria-label, so screen readers get the number as text and the digit boxes are hidden from them. */}
                    <span className="sr-only">{total.toLocaleString('en-IN')}</span>
                    <span key="digits" className="flex gap-0.5" aria-hidden="true">
                        {String(total).split('').map((d, i) => <span key={i} className="border border-white px-0.5 font-mono leading-tight">{d}</span>)}
                    </span>
                </>
            )}
        </p>
    )
}

function FooterWaves() {
    return (
        <svg className="pointer-events-none absolute -top-10 right-0 h-72 w-96 text-white/15" viewBox="0 0 400 300" fill="none" aria-hidden="true">
            {Array.from({ length: 18 }, (_, i) => (
                <path key={i} d={`M${40 + i * 8} -10 C ${120 + i * 6} ${120 - i * 2}, ${260 + i * 4} ${40 + i * 6}, ${380 - i * 2} ${300 - i * 4}`} stroke="currentColor" strokeWidth="1" />
            ))}
        </svg>
    )
}
