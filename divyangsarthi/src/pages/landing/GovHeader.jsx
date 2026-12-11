import { HEADER_LOGOS } from '../../constant/constant'

// Government of India / MeitY, Divyang SARTHI and MANUU logos
export default function GovHeader() {
    return (
        <div className="flex flex-col justify-between mx-2 my-4 sm:flex-row sm:items-end">
            <div className="flex flex-col items-center sm:flex-row sm:gap-4">
                {/* Height is fixed; width follows each logo's natural aspect ratio (width/height attrs = natural ratio at 88px tall). */}
                <img className="h-22 w-auto" {...HEADER_LOGOS.ashoka} sizes="52px" width="52" height="88" alt="Ashoka" />
                <div className="flex flex-col justify-center gap-1 leading-tight mt-3"><span>Government of India</span><strong>Ministry of Electronics and Information Technology</strong></div>
            </div>
            <div>
                <img className="h-22 w-auto" {...HEADER_LOGOS.divyangSarthi} sizes="149px" width="149" height="88" alt="Logo" />
            </div>
            <div>
                <img className="h-22 w-auto" {...HEADER_LOGOS.manuu} sizes="197px" width="197" height="88" alt="Mannu-Logo" />
            </div>
        </div>
    )
}
