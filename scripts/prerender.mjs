import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { getPage, getPublicPaths, renderPage, site } from '../dist-ssr/prerender.js'

const output = 'dist'
const template = await readFile(join(output, 'index.html'), 'utf8')
const publicPaths = getPublicPaths()
if (!template.includes('<!--seo-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('The built HTML template is missing its pre-rendering placeholders.')
}

for (const path of [...publicPaths, '/404']) {
  const { head, markup, pageKey } = await renderPage(path)
  if (!/<h1[ >]/u.test(markup)) throw new Error(`The pre-rendered page at ${path} is missing its primary heading.`)
  const html = template
    .replace('<head>', () => `<head data-seo-path="${pageKey}">`)
    .replace('<!--seo-head-->', () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${pageKey}">${markup}</div>`)
  const file = join(output, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const sitemapUrl = site.origin && site.indexable ? new URL('/sitemap.xml', site.origin).href : ''
const robots = ['User-agent: *', 'Disallow: /api/', ...(sitemapUrl ? [`Sitemap: ${sitemapUrl}`] : [])]
await writeFile(join(output, 'robots.txt'), `${robots.join('\n')}\n`)

if (sitemapUrl) {
  const urls = publicPaths
    .filter(path => !getPage(path).metadata.robots)
    .map(path => `  <url><loc>${new URL(path, site.origin).href}</loc></url>`)
  await writeFile(join(output, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'))
} else if (!site.origin) {
  console.warn('SEO: set SITE_ORIGIN to generate a production sitemap and canonical URLs.')
}
