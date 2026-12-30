import { MISSION_VISION } from '../../constant/constant'

export default function MissionVision() {
    return (
        <section aria-label="Mission and vision" className="mx-auto w-full max-w-330 grid grid-cols-1 gap-5 pb-6 md:grid-cols-2">
            {MISSION_VISION.map(({ key, title, Icon, accent, iconBg, text }) => (
                <article key={key} aria-labelledby={`${key}-heading`} className={`relative rounded-[20px] border border-slate-200 bg-white px-6 py-7 shadow-sm before:absolute before:bottom-7 before:left-0 before:top-7 before:w-0.75 before:rounded-r ${accent}`} >
                    <div className="flex items-center gap-3.5">
                        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBg}`}>
                            <Icon size={24} aria-hidden="true" />
                        </span>
                        <h2 id={`${key}-heading`} className="text-xl font-bold text-slate-900">{title}</h2>
                    </div>
                    <p className="mt-5 text-[15px] leading-[1.9] text-slate-700 sm:text-base">{text}</p>
                </article>
            ))}
        </section>
    )
}
