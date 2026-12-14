import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Menu, Video, X } from 'lucide-react'
import { NAV_ITEMS } from '../routes/routes'

const base = 'inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200'
const active = { className: 'bg-white text-indigo-700 shadow-sm' }
const inactive = { className: 'text-slate-600 hover:text-slate-900' }

function NavLinks({ onNavigate }) {
  return NAV_ITEMS.map(({ path, label, icon: Icon, exact }) => (
    <Link
      key={path}
      to={path}
      activeOptions={{ exact: Boolean(exact) }}
      activeProps={active}
      inactiveProps={inactive}
      onClick={onNavigate}
      className={base}
    >
      <Icon size={17} />{label}
    </Link>
  ))
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" onClick={close} className="flex items-center gap-3 rounded-xl">
          <span className="rounded-xl bg-linear-to-br from-indigo-600 to-violet-600 p-2.5 text-white shadow-md shadow-indigo-200"><Video size={20} /></span>
          <span>
            <span className="block font-semibold tracking-tight text-slate-900">Divyang Sarthi</span>
            <span className="block text-xs text-slate-500">Public analytics &amp; directory</span>
          </span>
        </Link>

        {/* Desktop (lg+): the links don't fit beside the logo on tablets, which use the menu button */}
        <nav aria-label="Main" className="hidden gap-1 rounded-xl bg-slate-200/60 p-1 lg:flex">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100 lg:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live API data
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="flex flex-col gap-1 border-t border-slate-200/70 bg-white p-3 lg:hidden">
          <NavLinks onNavigate={close} />
        </nav>
      )}
    </header>
  )
}