import { lazy } from 'react'
import { matchPath } from 'react-router'
import { projects } from '../../features/projects/data/projects'
import { aboutMetadata, homeMetadata, notFoundMetadata, projectsMetadata, type PageMetadata } from '../seo/metadata'

const projectPattern = '/projects/:slug'

export const routes = [
  { path: '/', Page: lazy(() => import('../../features/home/pages/HomePage')), metadata: homeMetadata },
  { path: '/about', Page: lazy(() => import('../../features/about/pages/AboutPage')), metadata: aboutMetadata },
  { path: '/projects', Page: lazy(() => import('../../features/projects/pages/ProjectsPage')), metadata: projectsMetadata },
]

export const ProjectDetailsPage = lazy(() => import('../../features/projects/pages/ProjectDetailsPage'))
export const projectRoute = projectPattern

export function getPublicPaths() {
  const slugs = projects.map(({ slug }) => slug)
  if (new Set(slugs).size !== slugs.length || slugs.some(slug => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) {
    throw new Error('Project slugs must be unique, lowercase, and hyphen-separated.')
  }
  return [...routes.map(route => route.path), ...slugs.map(slug => `/projects/${slug}`)]
}

export function getPage(pathname: string): { path?: string; metadata: PageMetadata } {
  const route = routes.find(({ path }) => matchPath(path, pathname))
  if (route) return route

  const match = matchPath(projectRoute, pathname)
  const project = match && projects.find(({ slug }) => slug === match.params.slug)
  if (project) {
    return {
      path: `/projects/${project.slug}`,
      metadata: { title: `${project.title} | کدکلید`, description: project.summary },
    }
  }

  return { metadata: notFoundMetadata }
}
