const tones = {
  indigo: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
  emerald: 'bg-emerald-50 text-emerald-600 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-600 ring-amber-100',
  sky: 'bg-sky-50 text-sky-600 ring-sky-100',
}

export default function StatCard({ label, value, hint, icon: Icon, tone = 'indigo' }) {
  return <article className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
    <div className="flex items-center justify-between gap-3">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <span className={`rounded-xl p-2.5 ring-1 ${tones[tone] ?? tones.indigo}`}><Icon size={19} /></span>
    </div>
    <p className="mt-4 text-3xl font-bold tracking-tight text-black-900 tabular-nums">{value}</p>
    {hint && <p className="mt-1.5 inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500">{hint}</p>}
  </article>
}
