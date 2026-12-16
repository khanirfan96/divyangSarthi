import { useEffect, useId, useRef, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { ACCOUNT_LINKS, MAIN_MENU, MENU_ACTIONS } from '../../constant/constant'

const link = 'inline-flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-white/10'
const activeLink = 'bg-white/10 ring-1 ring-white/20' // the "Home" pill
const button = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-[13px] font-semibold transition'
const TONES = {
    outline: 'border border-white/25 bg-white/5 text-white hover:bg-white/10',
    accent: 'bg-orange-300 text-slate-900 hover:bg-orange-200',
    light: 'bg-white text-slate-900 hover:bg-slate-100',
}

// App routes ("/...") use the router; anything else opens in a new tab
function MenuLink({ href, exact = false, activeClassName, children, ...props }) {
    if (href.startsWith('/')) {
        return (
            <Link to={href} activeOptions={{ exact }} activeProps={activeClassName ? { className: activeClassName, 'aria-current': 'page' } : undefined} {...props}>
                {children}
            </Link>
        )
    }
    return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

// About Us / Gallery. Desktop: a panel under the button. Mobile (stacked): the links open inline, indented.
// Closes on outside click, Escape, focus leaving it, or choosing a link.
function Dropdown({ item, stacked = false, onNavigate }) {
    const [open, setOpen] = useState(false)
    const ref = useRef(null)
    const id = useId()

    useEffect(() => {
        if (!open || stacked) return
        const onPointerDown = (event) => { if (!ref.current?.contains(event.target)) setOpen(false) }
        const onKeyDown = (event) => {
            if (event.key !== 'Escape') return
            setOpen(false)
            ref.current?.querySelector('button')?.focus()
        }
        document.addEventListener('pointerdown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
            document.removeEventListener('pointerdown', onPointerDown)
            document.removeEventListener('keydown', onKeyDown)
        }
    }, [open, stacked])

    const choose = () => { setOpen(false); onNavigate?.() }

    return (
        <li ref={ref} className="relative" onBlur={stacked ? undefined : (event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}>
            <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)} className={`${link} ${stacked ? 'w-full justify-between' : ''}`}>
                {item.label}
                <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && (
                <ul id={id} className={stacked ? 'ml-3 border-l border-white/15 pl-2' : 'absolute left-0 top-full z-40 mt-2 min-w-48 rounded-lg bg-white py-1.5 shadow-lg ring-1 ring-slate-200'}>
                    {item.children.map((child) => (
                        <li key={child.href}>
                            <MenuLink href={child.href} onClick={choose} activeClassName={stacked ? activeLink : 'bg-slate-50 text-blue-800'}
                                className={stacked ? `${link} w-full` : 'block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-800'}
                            >
                                {child.label}
                            </MenuLink>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    )
}

function NavLinks({ stacked = false, onNavigate }) {
    return (
        <ul className={stacked ? 'flex flex-col gap-1' : 'flex items-center gap-1'}>
            {MAIN_MENU.map((item) => item.children ? (
                <Dropdown key={item.label} item={item} stacked={stacked} onNavigate={onNavigate} />
            ) : (
                <li key={item.label}>
                    <MenuLink href={item.href} exact={item.exact} activeClassName={activeLink} onClick={onNavigate} className={`${link} ${stacked ? 'w-full' : ''}`}>
                        {item.label}
                    </MenuLink>
                </li>
            ))}
        </ul>
    )
}

function ActionLinks({ items, stacked = false, onNavigate }) {
    return (
        <ul className={stacked ? 'flex flex-col gap-2' : 'flex items-center gap-2'}>
            {items.map(({ label, href, Icon, tone, arrow, iconAfter }) => (
                <li key={label}>
                    <MenuLink href={href} onClick={onNavigate} className={`${button} ${TONES[tone]} ${stacked ? 'w-full' : ''}`}>
                        {!iconAfter && <Icon size={15} aria-hidden="true" />}
                        {label}
                        {iconAfter && <Icon size={15} aria-hidden="true" />}
                        {arrow && <ChevronRight size={15} aria-hidden="true" />}
                    </MenuLink>
                </li>
            ))}
        </ul>
    )
}

// Dark menu bar; stays at the top of the screen while scrolling.
// 2xl (1536px) and up: everything in one row (it needs ~1400px). Below that: a "Menu" button opens the same links as a stacked panel.
export default function MainMenu() {
    const [open, setOpen] = useState(false)
    const close = () => setOpen(false)

    // Close the mobile panel whenever the page changes (also on Back/Forward)
    const pathname = useRouterState({ select: (state) => state.location.pathname })
    const [lastPath, setLastPath] = useState(pathname)
    if (pathname !== lastPath) {
        setLastPath(pathname)
        setOpen(false)
    }

    return (
        <nav aria-label="Main" className="sticky top-0 z-30 bg-[#0f1a33] shadow-md">
            <div className="mx-auto flex min-h-14 max-w-360 items-center justify-between gap-4 px-4 py-2 sm:px-6">
                <div className="hidden items-center gap-3 2xl:flex">
                    <NavLinks />
                    <ActionLinks items={MENU_ACTIONS} />
                </div>

                <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="main-menu-panel"
                    className={`${link} text-sm 2xl:hidden`}
                >
                    {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}Menu
                </button>

                <div className="flex items-center">
                    <span className="mr-4 hidden h-8 w-px bg-white/20 2xl:block" aria-hidden="true" />
                    <ActionLinks items={ACCOUNT_LINKS} />
                </div>
            </div>

            {open && (
                <div id="main-menu-panel" className="max-h-[calc(100vh-3.5rem)] overflow-y-auto border-t border-white/10 px-4 pb-5 pt-3 sm:px-6 2xl:hidden">
                    <NavLinks stacked onNavigate={close} />
                    <div className="mt-4 border-t border-white/10 pt-4">
                        <ActionLinks items={MENU_ACTIONS} stacked onNavigate={close} />
                    </div>
                </div>
            )}
        </nav>
    )
}
