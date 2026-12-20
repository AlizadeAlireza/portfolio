import { StrictMode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import homeBodyFont from './assets/fonts/YekanBakh-Regular.woff2?url'
import homeHeadingFont from './assets/fonts/YekanBakh-Black.woff2?url'
import primaryHeadingFont from './assets/fonts/YekanBakh-ExtraBlack.woff2?url'
import AppRoutes from './app/routes/AppRoutes'
import { getPage, getPublicPaths } from './app/routes/routeDefinitions'
import { headTags, site } from './app/seo/metadata'
import { serializeStructuredData } from './app/seo/structuredData'

export { getPage, getPublicPaths, site }

export async function renderPage(pathname: string) {
  const { path, metadata } = getPage(pathname)
  const head = renderToStaticMarkup(
    <>
      {(path === '/' || path === '/about' || path === '/projects') && <link rel="preload" href={path === '/' ? homeHeadingFont : primaryHeadingFont} as="font" type="font/woff2" crossOrigin="anonymous" />}
      {path === '/' && <link rel="preload" href={homeBodyFont} as="font" type="font/woff2" crossOrigin="anonymous" />}
      {headTags(path, metadata).map((tag, index) => {
        switch (tag.tag) {
          case 'title':
            return <title key={index} data-seo="">{tag.text}</title>
          case 'meta':
            return <meta key={index} data-seo="" {...tag.attrs} />
          case 'link':
            return <link key={index} data-seo="" {...tag.attrs} />
          case 'script':
            return <script key={index} data-seo="" type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: serializeStructuredData(tag.data) }} />
        }
      })}
    </>,
  )
  const errors: unknown[] = []
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={pathname}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
    { onError: error => { errors.push(error) } },
  )
  const markup = await new Response(prelude).text()
  if (errors.length) throw new AggregateError(errors, `Could not pre-render ${pathname}`)
  return { head, markup, pageKey: path ?? '404' }
}
