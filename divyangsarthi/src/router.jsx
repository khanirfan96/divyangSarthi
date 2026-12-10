import { createRootRoute, createRoute, createRouter, lazyRouteComponent } from '@tanstack/react-router'
import AnalyticsOverview from './pages/AnalyticsOverview'
import MainLayout from './layouts/Mainlayout'
import PageSkeleton from './components/PageSkeleton'
import NotFound from './pages/NotFound'
import { validateDirectorySearch } from './directory/searchSchema'
import DashboardLayout from './layouts/DashboardLayout'
import LandingPage from './pages/LandingPage'

const rootRoute = createRootRoute({
  component: MainLayout,
  notFoundComponent: NotFound,
})

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'dashboard', // pathless layout: shares one provider, adds no URL segment
  component: DashboardLayout,
})

const dashRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/',
  component: LandingPage,
})

const overviewRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/overview',
  component:  lazyRouteComponent(() => import('./pages/AnalyticsOverview')),
})

const videosRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: '/videos',
  // Loaded only when the route is opened (keeps the first load smaller)
  component: lazyRouteComponent(() => import('./pages/VideoLibrary')),
})

const directoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/directory',
  // tab, filters and page live in the URL: /directory?tab=professionals&state=Kerala&page=2
  validateSearch: validateDirectorySearch,
  component: lazyRouteComponent(() => import('./pages/Directory')),
})

const impactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/impact',
  component: lazyRouteComponent(() => import('./pages/ImpactDashboard')),
})

const videoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/video/$id',
  component: lazyRouteComponent(() => import('./pages/VideoDetail')),
})

const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/events',
  component: lazyRouteComponent(() => import('./pages/Events')),
})

const routeTree = rootRoute.addChildren([dashboardRoute.addChildren([dashRoute, overviewRoute, videosRoute]), directoryRoute, impactRoute, videoRoute, eventsRoute])

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent', // start loading a page when its link is hovered/focused
  defaultPendingComponent: PageSkeleton,
  defaultPendingMs: 150,
  scrollRestoration: true,
})