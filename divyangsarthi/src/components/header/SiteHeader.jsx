import GovHeader from './GovHeader'
import InfoStrip from './InfoStrip'
import MainMenu from './MainMenu'

// Shown on every page. The menu is a sibling (not inside <header>) so it can stick to the top of the whole page.
export default function SiteHeader() {
    return (
        <>
            <header>
                <GovHeader />
                <InfoStrip />
            </header>
            <MainMenu />
        </>
    )
}
