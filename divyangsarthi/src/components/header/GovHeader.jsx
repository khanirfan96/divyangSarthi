import { HEADER_LOGOS } from '../../constant/constant'

// White top band: Government of India / MeitY on the left, Divyang SARTHI in the middle, MANUU on the right.
// Phones and small tablets: stacked and centred. md and up: one row.
export default function GovHeader() {
    return (
        <div className="border-b border-slate-200 bg-white">
            <div className="flex flex-col items-center gap-4 px-4 py-4 md:flex-row md:justify-between md:gap-6 md:px-8 lg:px-14 lg:py-3">
                <div className="flex flex-col items-center gap-1 md:flex-row md:items-end md:gap-2">
                    {/* Height is fixed; width follows each logo's natural ratio (the width/height attributes carry that ratio). */}
                    <img className="h-16 w-auto" {...HEADER_LOGOS.ashoka} sizes="38px" width="52" height="88" alt="Emblem of India" />
                    <p className="text-center leading-snug md:pb-1 md:text-left">
                        <span className="block text-sm text-slate-700">Government of India</span>
                        <strong className="block text-sm font-semibold text-slate-900 lg:text-[15px]">Ministry of Electronics and Information Technology</strong>
                    </p>
                </div>
                {/* This image has more empty space around the artwork, so it is drawn taller to look the same size as the others */}
                <img className="h-20 w-auto" {...HEADER_LOGOS.divyangSarthi} sizes="136px" width="149" height="88" alt="Divyang SARTHI" />
                <img className="h-16 w-auto" {...HEADER_LOGOS.manuu} sizes="144px" width="197" height="88" alt="Maulana Azad National Urdu University" />
            </div>
        </div>
    )
}
