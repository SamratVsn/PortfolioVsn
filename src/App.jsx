import { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import PageLayout from './Components/PageLayout'
import RouteFallback from './Components/RouteFallback'
import RouteErrorBoundary from './Components/RouteErrorBoundary'
import { lazyPage } from './routes/lazyPages'
import { PROJECT_ROUTES, STATIC_ROUTES } from './content/routes'

// The homepage stays in the initial bundle; every other page and all nine case
// studies are split and preloaded on demand (see src/routes/lazyPages.jsx).
const LAZY_PAGES = {
  about: lazyPage('about'),
  projects: lazyPage('projects'),
  contact: lazyPage('contact'),
  privacy: lazyPage('privacy'),
  'not-found': lazyPage('not-found'),
}

const PAGE_COMPONENTS = {
  home: Home,
  ...LAZY_PAGES,
}

const PROJECT_PAGES = Object.fromEntries(
  PROJECT_ROUTES.map((route) => [route.id, lazyPage(route.id)])
)

const NotFoundPage = LAZY_PAGES['not-found']

export default function App() {
  return (
    <RouteErrorBoundary>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
        {STATIC_ROUTES.map((route) => {
          const Page = PAGE_COMPONENTS[route.id]
          return <Route key={route.id} path={route.url} element={<Page />} />
        })}
        {PROJECT_ROUTES.map((route) => {
          const Page = PROJECT_PAGES[route.id]
          return (
            <Route
              key={route.id}
              path={route.url}
              element={
                <PageLayout>
                  <Suspense fallback={<RouteFallback />}>
                    <Page />
                  </Suspense>
                </PageLayout>
              }
            />
          )
        })}
        {/* Unknown paths, including unknown /projects/* slugs, share the
            standalone 404 page so direct loads hydrate the prerendered 404.html. */}
        <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </RouteErrorBoundary>
  )
}
