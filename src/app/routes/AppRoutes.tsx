import { Suspense } from 'react'
import { Route, Routes } from 'react-router'
import MainLayout from '../layout/MainLayout'
import NotFoundPage from '../../pages/NotFoundPage'
import { ProjectDetailsPage, projectRoute, routes } from './routeDefinitions'

export default function AppRoutes() {
  return (
    <Suspense fallback={<p role="status" className="p-6 text-hero-muted">در حال بارگیری صفحه…</p>}>
      <Routes>
        <Route element={<MainLayout />}>
          {routes.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
          <Route path={projectRoute} element={<ProjectDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
