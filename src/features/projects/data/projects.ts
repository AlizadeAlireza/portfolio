export type Project = {
  slug: string
  title: string
  summary: string
  description: string
}

// Add portfolio entries here; each slug is used in /projects/:slug.
export const projects: Project[] = []
