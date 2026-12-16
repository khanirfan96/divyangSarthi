import { Link } from '@tanstack/react-router'

// Light-blue band under the logos with the one-line platform description
export default function InfoStrip() {
    return (
        <div className="border-b border-blue-100 bg-[#eef4fb] px-4 py-2">
            <p className="mx-auto max-w-200 text-center text-[13px] font-semibold leading-relaxed text-slate-900">
                Divyang-SARTHI is a technology-driven platform, developed using AR, VR and digital tools available free of cost to support assessment,
                learning, and independent living for persons with <span className="underline underline-offset-2">intellectual and developmental disabilities.</span>{' '}
                For more details <Link to="/content" className="underline underline-offset-2 hover:text-blue-800">Explore free Resource</Link>
            </p>
        </div>
    )
}
