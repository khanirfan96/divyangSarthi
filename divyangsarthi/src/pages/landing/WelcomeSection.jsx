import { WELCOME_AUDIENCES, WELCOME_CONTENT } from '../../constant/constant'

export default function WelcomeSection() {
    return (
        <section aria-labelledby="welcome-heading" className="sm:py-10 mx-auto w-full max-w-330">
            <div className="mx-auto max-w-325 rounded-[28px] border border-slate-200 bg-linear-to-br from-blue-50 via-white to-emerald-50/60 px-5 py-10 text-center shadow-sm sm:px-10 sm:py-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-600">{WELCOME_CONTENT.eyebrow}</p>
                <h2 id="welcome-heading" className="mt-2 text-[clamp(1.6rem,3vw,2rem)] font-bold text-slate-900">{WELCOME_CONTENT.title}</h2>

                <div className="mx-auto mt-4 flex h-1 w-18 overflow-hidden rounded-full" aria-hidden="true">
                    <span className="w-1/3 bg-amber-400" />
                    <span className="w-2/3 bg-blue-700" />
                </div>

                <p className="mx-auto mt-6 max-w-215 text-[15px] leading-[1.9] text-slate-700 sm:text-base">
                    {WELCOME_CONTENT.description}
                </p>

                <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
                    {WELCOME_AUDIENCES.map(({ label, className }) => ( <li key={label} className={`rounded-xl border px-4 py-2 text-sm font-semibold ${className}`}>{label}</li> ))}
                </ul>

                <div className="mx-auto mt-6 max-w-88 border-t border-slate-200" aria-hidden="true" />

                <figure className="mt-6">
                    <blockquote className="text-[clamp(1.15rem,2vw,1.4rem)] font-semibold text-slate-800">{WELCOME_CONTENT.quote}</blockquote>
                    <figcaption lang="hi" className="mt-2 text-sm text-slate-500">{WELCOME_CONTENT.tagline}</figcaption>
                </figure>
            </div>
        </section>
    )
}
