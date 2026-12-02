// items: [{ id, label }]. `name` links tabs to a panel (ids `${name}-tab-${id}` / `${name}-panel`). `toggle` renders pressed-buttons instead of tabs.
export default function SegmentedControl({ items, value, onChange, label, name, toggle = false }) {
  return (
    <div role={toggle ? 'group' : 'tablist'} aria-label={label} className="inline-flex w-fit gap-1 rounded-xl bg-slate-200/60 p-1">
      {items.map(({ id, label: text }) => {
        const active = value === id
        const a11y = toggle
          ? { 'aria-pressed': active }
          : { role: 'tab', 'aria-selected': active, ...(name && { id: `${name}-tab-${id}`, 'aria-controls': `${name}-panel` }) }
        return (
          <button key={id} type="button" onClick={() => onChange(id)} {...a11y}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${active ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {text}
          </button>
        )
      })}
    </div>
  )
}