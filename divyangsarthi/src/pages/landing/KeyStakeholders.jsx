import { ArrowUpRight } from 'lucide-react'
import Carousel from '../../components/Carousel'
import { STAKEHOLDERS, STAKEHOLDER_PER_VIEW } from '../../constant/constant'
import SectionHeading from './SectionHeading'

function StakeholderCard({ stakeholder: s }) {
    return (
        <a href={s.url} target="_blank" rel="noopener noreferrer" title={s.title} className="group flex h-48 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex flex-1 items-center justify-center">
                <img src={s.logo} alt={`${s.title} logo`} loading="lazy" decoding="async" className="max-h-24 max-w-[70%] object-contain" />
            </div>
            <div className="flex items-center justify-between text-sm font-semibold text-slate-800">
                <span>{s.name}</span>
                <ArrowUpRight size={16} className="text-slate-500 transition group-hover:text-slate-900" aria-hidden="true" />
            </div>
        </a>
    )
}

export default function KeyStakeholders() {
    return (
        <div className="border-y border-slate-200 bg-slate-50 px-4 py-12 sm:-mx-6 sm:px-6">
            <section aria-labelledby="stakeholders-heading" className="space-y-8 mx-auto w-full max-w-330">
                <SectionHeading id="stakeholders-heading">Key Stakeholders</SectionHeading>
                <Carousel items={STAKEHOLDERS} getKey={(s) => s.name} renderItem={(s) => <StakeholderCard stakeholder={s} />} perView={STAKEHOLDER_PER_VIEW} variant="footer" label="stakeholders" />
            </section>
        </div>
    )
}
