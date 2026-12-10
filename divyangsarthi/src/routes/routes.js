import { BarChart3, CalendarDays, Library, MapPin, HeartHandshake, LayoutDashboard} from 'lucide-react'

// Single source of truth for the Navbar links. To add a page: add it here and in router.jsx.
export const NAV_ITEMS = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { path: '/overview', label: 'Overview', icon: BarChart3, exact: true },
    { path: '/videos', label: 'Video library', icon: Library },
    { path: '/directory', label: 'Directory', icon: MapPin },
    { path: '/impact', label: 'Impact', icon: HeartHandshake },
    { path: '/events', label: 'Events', icon: CalendarDays },
]