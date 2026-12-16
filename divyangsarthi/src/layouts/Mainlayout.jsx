import { Outlet } from '@tanstack/react-router'
import SiteHeader from '../components/header/SiteHeader'
import SiteFooter from '../components/SiteFooter'

export default function MainLayout() {
  return (
      <div className="flex min-h-screen flex-col bg-linear-to-br from-indigo-50/60 via-slate-50 to-slate-50">
        <a href="#main" className="sr-only rounded-lg bg-white px-4 py-2 text-sm font-medium text-indigo-700 shadow focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto w-full max-w-full flex-1">
          <Outlet />
        </main>
        {/* Same width and side spacing the footer had inside the home page */}
        <div className="mx-auto mt-12 w-full max-w-330 sm:px-6 lg:max-w-full lg:px-8">
          <SiteFooter />
        </div>
      </div>
  )
}
