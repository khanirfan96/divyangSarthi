import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

const FOCUSABLE = 'button, video, iframe, a[href], [tabindex]:not([tabindex="-1"])'

// The one dialog shell for the whole app: overlay, close button, Escape, focus handling, scroll lock.
// - `title` (+ optional `eyebrow`) renders a header; without it the close button floats over the content (media dialogs, use `label` for screen readers).
// - `side` makes it a right-hand panel. `closeOnEscape={false}` hands Escape to a dialog stacked on top.
export default function Modal({ title, eyebrow, label, onClose, size = 'max-w-3xl', side = false, closeOnEscape = true, children }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden' // lock page scroll behind the dialog
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.() // give focus back to what opened the dialog
    }
  }, [])

  useEffect(() => {
    if (!closeOnEscape) return
    const onKeyDown = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [closeOnEscape, onClose])

  // keep keyboard focus inside the dialog
  const trapTab = (event) => {
    if (event.key !== 'Tab') return
    const items = event.currentTarget.querySelectorAll(FOCUSABLE)
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }

  const closeButton = (
    <button
      ref={closeRef}
      type="button"
      onClick={onClose}
      aria-label="Close"
      className={title ? 'rounded-lg p-2 text-slate-500 transition hover:bg-slate-100' : 'absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 active:scale-95'}
    >
      <X size={20} />
    </button>
  )

  return (
    <div className={`fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[1px] ${side ? '' : 'flex items-center justify-center p-4'}`} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title ?? label}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={trapTab}
        className={`flex flex-col overflow-hidden bg-white shadow-2xl ${side ? `absolute right-0 top-0 h-full w-full ${size}` : `relative max-h-[90vh] w-full ${size} rounded-2xl`}`}
      >
        {title ? (
          <header className="flex shrink-0 items-start justify-between gap-3 border-b border-slate-100 p-5">
            <div className="min-w-0">
              {eyebrow && <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">{eyebrow}</p>}
              <h2 className="mt-1 text-xl font-bold leading-snug text-slate-900">{title}</h2>
            </div>
            {closeButton}
          </header>
        ) : closeButton}
        {children}
      </div>
    </div>
  )
}