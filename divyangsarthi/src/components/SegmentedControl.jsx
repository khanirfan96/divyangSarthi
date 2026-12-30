const TONES = {
  // grey track, white selected pill (Directory tabs)
  light: { track: 'bg-slate-200/60', on: 'bg-white text-indigo-700 shadow-sm', off: 'text-slate-600 hover:text-slate-900' },
  // white track, navy selected pill (Resource Hub filters)
  dark: { track: 'border border-slate-200 bg-white', on: 'bg-[#0f1a33] text-white shadow-sm', off: 'text-slate-600 hover:text-slate-900' },
}

// items: [{ id, label, lang? }]. `name` links tabs to a panel (ids `${name}-tab-${id}` / `${name}-panel`). `toggle` renders pressed-buttons instead of tabs.
export default function SegmentedControl({ items, value, onChange, label, name, toggle = false, tone = 'light' }) {
  const t = TONES[tone]
  return (
    <div role={toggle ? 'group' : 'tablist'} aria-label={label} className={`inline-flex w-fit gap-1 rounded-xl p-1 ${t.track}`}>
      {items.map(({ id, label: text, lang }) => {
        const active = value === id
        const a11y = toggle
          ? { 'aria-pressed': active }
          : { role: 'tab', 'aria-selected': active, ...(name && { id: `${name}-tab-${id}`, 'aria-controls': `${name}-panel` }) }
        return (
          <button key={id} type="button" onClick={() => onChange(id)} lang={lang} {...a11y}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${active ? t.on : t.off}`}
          >
            {text}
          </button>
        )
      })}
    </div>
  )
}
