import { useEffect } from 'react'
import { getPage } from '../routes/routeDefinitions'
import { headTags } from './metadata'
import { serializeStructuredData } from './structuredData'

export function usePageHead(pathname: string) {
  useEffect(() => {
    const { path, metadata } = getPage(pathname)
    const pageKey = path ?? '404'
    if (document.head.dataset.seoPath === pageKey) return

    const head = document.createDocumentFragment()
    for (const tag of headTags(path, metadata)) {
      const element = document.createElement(tag.tag)
      element.setAttribute('data-seo', '')
      if (tag.tag === 'title') element.textContent = tag.text
      else if (tag.tag === 'script') {
        element.setAttribute('type', 'application/ld+json')
        element.textContent = serializeStructuredData(tag.data)
      } else {
        for (const [name, value] of Object.entries(tag.attrs)) element.setAttribute(name, value)
      }
      head.append(element)
    }

    document.head.querySelectorAll('[data-seo]').forEach(element => element.remove())
    document.head.append(head)
    document.head.dataset.seoPath = pageKey
  }, [pathname])
}
