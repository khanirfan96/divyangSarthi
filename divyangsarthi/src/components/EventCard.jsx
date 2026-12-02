import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { formatDate } from './utils'

export default function EventCard({ event, onOpen }) {
  return (
    <article onClick={() => onOpen(event)} className="group flex cursor-pointer flex-col rounded-3xl border border-slate-200/80 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-linear-to-br from-indigo-100 to-violet-100">
        {event.thumbnailUrl && (
          <img src={event.thumbnailUrl} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        )}
      </div>

      <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-indigo-100">
            <CalendarDays size={14} />{event.type}
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-500"><CalendarDays size={14} />{formatDate(event.date)}</span>
        </div>

        <h3 className="mt-4 line-clamp-3 text-xl font-semibold leading-snug text-slate-900">{event.name}</h3>
        <p className="mt-3 line-clamp-3 leading-relaxed text-slate-500">{event.content}</p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <button type="button" onClick={(e) => { e.stopPropagation(); onOpen(event) }} className="font-semibold capitalize text-slate-900">View {event.type}</button>
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100"><ArrowUpRight size={18} /></span>
        </div>
      </div>
    </article>
  )
}