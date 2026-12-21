type Reference = { '@id': string }

type Organization = {
  '@type': 'Organization'
  '@id': string
  name: string
  alternateName: string[]
  url: string
  logo: string
}

type WebSite = {
  '@type': 'WebSite'
  '@id': string
  name: string
  alternateName: string[]
  url: string
  inLanguage: string
  publisher: Reference
}

type WebPage = {
  '@type': 'WebPage' | 'AboutPage' | 'CollectionPage'
  '@id': string
  url: string
  name: string
  description: string
  inLanguage: string
  isPartOf: Reference
  about?: Reference
}

export type StructuredData = {
  '@context': 'https://schema.org'
  '@graph': [Organization, WebSite, WebPage]
}

export function buildStructuredData(
  site: { origin: string; name: string; alternateName: string[]; language: string },
  url: string,
  page: { title: string; description: string; pageType?: WebPage['@type'] },
): StructuredData {
  const home = new URL('/', site.origin).href
  const organizationId = `${home}#organization`
  const websiteId = `${home}#website`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: site.name,
        alternateName: site.alternateName,
        url: home,
        logo: new URL('/favicon.svg', home).href,
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: site.name,
        alternateName: site.alternateName,
        url: home,
        inLanguage: site.language,
        publisher: { '@id': organizationId },
      },
      {
        '@type': page.pageType ?? 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        inLanguage: site.language,
        isPartOf: { '@id': websiteId },
        ...(page.pageType === 'AboutPage' && { about: { '@id': organizationId } }),
      },
    ],
  }
}

export function serializeStructuredData(data: StructuredData) {
  return JSON.stringify(data).replaceAll('<', '\\u003c')
}
