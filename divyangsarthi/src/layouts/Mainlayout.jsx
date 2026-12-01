import { Outlet } from '@tanstack/react-router'
import Navbar from '../components/Navbar'

export default function MainLayout() {
  return (
      <div className="flex min-h-screen flex-col bg-linear-to-br from-indigo-50/60 via-slate-50 to-slate-50">
        <a href="#main" className="sr-only rounded-lg bg-white px-4 py-2 text-sm font-medium text-indigo-700 shadow focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
        <footer className="mx-auto w-full max-w-7xl px-4 pb-8 pt-4 text-center text-xs text-slate-400 sm:px-6 lg:px-8">Divyang Sarthi</footer>
      </div>
  )
}