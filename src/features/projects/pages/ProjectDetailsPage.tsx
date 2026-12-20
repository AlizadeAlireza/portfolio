import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'
import NotFoundPage from '../../../pages/NotFoundPage'

export default function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((entry) => entry.slug === slug)

  if (!project) return <NotFoundPage />

  return (
    <article className="max-w-3xl">
      <Link to="/projects" className="text-sm text-[#a85015] dark:text-brand-orange hover:underline">بازگشت به نمونه‌کارها</Link>
      <h1 className="mt-6 text-4xl font-bold tracking-tight">{project.title}</h1>
      <p className="mt-4 text-xl text-hero-muted">{project.summary}</p>
      <p className="mt-8 whitespace-pre-line leading-8 text-hero-muted">{project.description}</p>
    </article>
  )
}
