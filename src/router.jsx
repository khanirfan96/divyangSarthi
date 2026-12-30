import { createRootRoute, createRoute, createRouter, lazyRouteComponent, notFound } from '@tanstack/react-router'
import { ANALYTICS_PERIODS, DEFAULT_ANALYTICS_PERIOD, GALLERY_TYPES } from './constant/constant'
import MainLayout from './layouts/Mainlayout'
import PageLoading from './components/loader/PageLoading'
import NotFound from './pages/NotFound'
import { validateDirectorySearch } from './directory/searchSchema'
import LandingPage from './pages/LandingPage'

const rootRoute = createRootRoute({
  component: MainLayout,
  notFoundComponent: NotFound,
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
})

// Every other page is loaded only when it is opened (keeps the first load smaller)
const page = (path, load, options = {}) => createRoute({ getParentRoute: () => rootRoute, path, component: lazyRouteComponent(load), ...options })

const routeTree = rootRoute.addChildren([
  homeRoute,
  // tab, filters and page live in the URL: /directory?tab=professionals&state=Kerala&page=2
  page('/directory', () => import('./pages/Directory'), { validateSearch: validateDirectorySearch }),
  // /gallery/events, /gallery/workshops, /gallery/podcasts: one page, the slug picks the list. Unknown slugs show Not Found.
  page('/gallery/$type', () => import('./pages/Events'), {
    beforeLoad: ({ params }) => { if (!GALLERY_TYPES.some((t) => t.slug === params.type)) throw notFound() },
  }),
  page('/about/divyangsarthi', () => import('./pages/AboutDivyangSarthi')),
  page('/about/manuu', () => import('./pages/AboutManuu')),
  page('/collaboration', () => import('./pages/Collaboration')),
  page('/important/links', () => import('./pages/ImportantLinks')),
  page('/contact', () => import('./pages/Contact')),
  // Resource Hub: /content?lang=hi&video=<id> (language tab and the open video live in the URL so they can be shared)
  page('/content', () => import('./pages/ResourceHub'), {
    validateSearch: ({ lang, video }) => ({
      lang: lang === 'hi' ? 'hi' : undefined,
      video: typeof video === 'string' && video ? video : undefined,
    }),
  }),
  // Content Analytics: /content-analytics?period=last_30_days (no period = all time)
  page('/content-analytics', () => import('./pages/ContentAnalytics'), {
    validateSearch: ({ period }) => ({
      period: ANALYTICS_PERIODS.some((p) => p.id === period) && period !== DEFAULT_ANALYTICS_PERIOD ? period : undefined,
    }),
  }),
])

export const router = createRouter({
  routeTree,
  // Like the live site: the first time a page is opened, its code is downloaded then and the full-screen loader
  // (components/loader) shows straight away until it is ready. (Pages are not preloaded on hover, which would
  // finish the download before the click and the loader would never appear.)
  defaultPreload: false,
  defaultPendingComponent: PageLoading,
  defaultPendingMs: 0,
  defaultPendingMinMs: 0, // the loader animates its own finish (100%, then fades)
  scrollRestoration: true,
})
