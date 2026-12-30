import { ArrowUpRight, CalendarDays } from 'lucide-react'
import { formatDate } from '../utils'
import Thumbnail from './Thumbnail'

export default function EventCard({ event, onOpen }) {
  return (
    <article onClick={() => onOpen(event)} className="group flex h-full cursor-pointer flex-col rounded-2xl border border-slate-200/80 bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Thumbnail src={event.thumbnailUrl} className="aspect-video rounded-xl" imgClassName="transition duration-300 group-hover:scale-105" />

      <div className="flex flex-1 flex-col px-2.5 pb-1.5 pt-3.5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-50 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-700 ring-1 ring-indigo-100">
            <CalendarDays size={13} aria-hidden="true" />{event.type}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500"><CalendarDays size={13} aria-hidden="true" />{formatDate(event.date)}</span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-base font-semibold leading-snug text-slate-900">{event.name}</h3>
        <p className="mb-4 mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{event.content}</p>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <button type="button" onClick={(e) => { e.stopPropagation(); onOpen(event) }} className="text-sm font-semibold capitalize text-slate-900">View {event.type}</button>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100" aria-hidden="true"><ArrowUpRight size={16} /></span>
        </div>
      </div>
    </article>
  )
}
