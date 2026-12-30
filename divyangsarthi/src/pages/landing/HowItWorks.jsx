import { HOW_IT_WORKS } from '../../constant/constant'

// "Easy Steps for Holistic Education": steps list + process illustration on a background image
export default function HowItWorks() {
    const { eyebrow, title, background, image, steps } = HOW_IT_WORKS
    return (
        <section aria-labelledby="how-it-works-heading" style={{ backgroundImage: `url(${background})` }}
            className="border-y border-slate-200 bg-sky-50 bg-cover bg-center bg-no-repeat py-6 sm:-mx-6 sm:py-10" >
            {/* Side margin grows with the screen; 2xl keeps the original mx-72 */}
            <div className="mx-4 rounded-3xl sm:mx-6 xl:mx-40 2xl:mx-72 border border-slate-200 bg-white/90 px-4 py-8 shadow-sm backdrop-blur-sm sm:px-8 sm:py-9">
                <div className="text-center">
                    <span className="inline-block rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-600">{eyebrow}</span>
                    <h2 id="how-it-works-heading" className="mt-3 text-[clamp(1.4rem,2.6vw,1.75rem)] font-bold text-slate-900">{title}</h2>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
                    <ol className="space-y-3.5">
                        {steps.map((step, index) => (
                            <li key={step.title} className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${step.badge}`} aria-hidden="true">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <div>
                                    <h3 className="font-semibold text-slate-900">{step.title}</h3>
                                    <p className="mt-2 text-sm leading-[1.75] text-slate-700">{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>

                    <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-linear-to-br from-violet-50/70 via-white to-sky-50/60 p-6">
                        <img src={image} alt={`Process: ${steps.map((s, i) => `${i + 1}. ${s.title}`).join(', ')}`} loading="lazy" decoding="async" width="661" height="510" className="w-full max-w-sm" />
                    </div>
                </div>
            </div>
        </section>
    )
}
