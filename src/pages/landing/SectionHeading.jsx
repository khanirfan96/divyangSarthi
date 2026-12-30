// Landing-page section title. `center` centres it; `underline` adds the short blue bar below.
export default function SectionHeading({ id, center = false, underline = false, children }) {
    const heading = <h2 id={id} className={`text-[clamp(1.5rem,2.5vw,2rem)] font-bold text-slate-900 ${center ? 'text-center' : ''}`}>{children}</h2>
    if (!underline) return heading
    return (
        <div className={center ? 'text-center' : ''}>
            {heading}
            <span className={`mt-3 block h-0.5 w-12 rounded-full bg-blue-800 ${center ? 'mx-auto' : ''}`} aria-hidden="true" />
        </div>
    )
}
