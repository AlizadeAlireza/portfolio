import { Route, Routes } from 'react-router'
import MainLayout from '../layout/MainLayout'
import HomePage from '../../features/home/pages/HomePage'
import AboutPage from '../../features/about/pages/AboutPage'
import ProjectsPage from '../../features/projects/pages/ProjectsPage'
import ProjectDetailsPage from '../../features/projects/pages/ProjectDetailsPage'
import NotFoundPage from '../../pages/NotFoundPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
