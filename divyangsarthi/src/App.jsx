import { useState, lazy, Suspense, } from 'react'
import { BarChart3, Library, Video } from 'lucide-react'
import AnalyticsOverview from './components/AnalyticsOverview'
import { DashboardProvider } from './context/DashboardProvider'

export default function App() {
  return <DashboardProvider><Shell /></DashboardProvider>
}

const VideoLibrary = lazy(() => import('./components/VideoLibrary'))

const TABS = [
  { id: 'overview', label: 'Analytics overview', icon: BarChart3 },
  { id: 'library', label: 'Video library', icon: Library },
]

function Shell() {
  const [activeTab, setActiveTab] = useState('overview')

  return <div className="min-h-screen bg-linear-to-br from-indigo-50/60 via-slate-50 to-slate-50">
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-linear-to-br from-indigo-600 to-violet-600 p-2.5 text-white shadow-md shadow-indigo-200"><Video size={20} /></div>
          <div>
            <p className="font-semibold tracking-tight text-slate-900">Divyang Sarthi</p>
            <p className="text-xs text-slate-500">Public video analytics</p>
          </div>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-100 sm:inline-flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          Live API data
        </span>
      </div>
    </header>

    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 inline-flex flex-wrap gap-1 rounded-xl bg-slate-200/60 p-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            aria-current={activeTab === id ? 'page' : undefined}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${activeTab === id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          ><Icon size={17} />{label}</button>
        ))}
      </div>
      {activeTab === 'overview' ? <AnalyticsOverview />
        : <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-slate-200/60" />}><VideoLibrary /></Suspense>}
    </main>

    <footer className="mx-auto max-w-7xl px-4 pb-8 pt-4 text-center text-xs text-slate-400 sm:px-6 lg:px-8">Divyang Sarthik</footer>
  </div>
}