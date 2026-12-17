import { PAGE_BANNER_SHAPES as SHAPES } from '../constant/constant'

const shape = 'pointer-events-none absolute select-none'

// Navy title banner at the top of inner pages (About, MANUU, ...). The pictures are decoration only:
// the books, bulb and triangle float up and down, the planet turns in place (animations in index.css).
// motion-safe: they stay still for people who turn on "reduce motion" in their system settings.
export default function PageBanner({ title }) {
    return (
        <div className="relative overflow-hidden bg-linear-to-r from-[#070f2b] via-[#0a1a45] to-[#1b5fae] px-4 py-12 sm:py-14">
            <img src={SHAPES.planet} alt="" width="125" height="71" className={`${shape} -left-2 top-3 w-20 opacity-30 motion-safe:animate-spin-slow sm:left-10 sm:w-24`} />
            <img src={SHAPES.books} alt="" width="109" height="84" className={`${shape} bottom-6 left-[10%] hidden w-22 motion-safe:animate-float md:block`} />
            <img src={SHAPES.bulb} alt="" width="64" height="95" className={`${shape} right-[13%] top-5 hidden w-14 motion-safe:animate-float md:block`} />
            <img src={SHAPES.triangle} alt="" width="110" height="121" className={`${shape} -bottom-6 right-2 w-16 opacity-30 motion-safe:animate-float sm:w-24`} />
            <h1 className="relative text-center text-2xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
        </div>
    )
}
