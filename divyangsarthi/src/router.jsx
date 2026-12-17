import { createRootRoute, createRoute, createRouter, lazyRouteComponent, notFound, redirect } from '@tanstack/react-router'
import { GALLERY_TYPES } from './constant/constant'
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

// /gallery/events, /gallery/workshops, /gallery/podcasts: one page, the slug picks the tab. Unknown slugs show Not Found.
const galleryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/gallery/$type',
  beforeLoad: ({ params }) => {
    if (!GALLERY_TYPES.some((t) => t.slug === params.type)) throw notFound()
  },
  component: lazyRouteComponent(() => import('./pages/Events')),
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about/divyangsarthi',
  component: lazyRouteComponent(() => import('./pages/AboutDivyangSarthi')),
})

const aboutManuuRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about/manuu',
  component: lazyRouteComponent(() => import('./pages/AboutManuu')),
})

const collaborationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/collaboration',
  component: lazyRouteComponent(() => import('./pages/Collaboration')),
})

// Old address of the Events page
const eventsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/events',
  beforeLoad: () => { throw redirect({ to: '/gallery/$type', params: { type: 'events' }, replace: true }) },
})

const routeTree = rootRoute.addChildren([dashboardRoute.addChildren([dashRoute, overviewRoute, videosRoute]), directoryRoute, impactRoute, videoRoute, galleryRoute, aboutRoute, aboutManuuRoute, collaborationRoute, eventsRoute])

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent', // start loading a page when its link is hovered/focused
  defaultPendingComponent: PageSkeleton,
  defaultPendingMs: 150,
  scrollRestoration: true,
})