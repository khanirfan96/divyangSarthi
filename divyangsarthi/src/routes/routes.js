import { BarChart3, Library, MapPin, HeartHandshake } from 'lucide-react'

// Single source of truth for the Navbar links. To add a page: add it here and in router.jsx.
export const NAV_ITEMS = [
    { path: '/', label: 'Analytics overview', icon: BarChart3, exact: true },
    { path: '/videos', label: 'Video library', icon: Library },
    { path: '/directory', label: 'Directory', icon: MapPin },
    { path: '/impact', label: 'Impact', icon: HeartHandshake },
]