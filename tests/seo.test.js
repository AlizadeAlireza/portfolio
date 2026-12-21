import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import test from 'node:test'
import { loadEnv } from 'vite'
import { getPublicPaths, site } from '../dist-ssr/prerender.js'

const environment = { ...loadEnv('production', process.cwd(), ''), ...process.env }
const origin = new URL(environment.SITE_ORIGIN?.trim() || 'https://www.codekilid.com').origin
const indexable = !environment.VERCEL_ENV || environment.VERCEL_ENV === 'production'
const outputFile = path => join('dist', path === '/' ? 'index.html' : `${path.slice(1)}.html`)

function metaTags(head, attribute, value) {
  return [...head.matchAll(/<meta\b[^>]*>/g)]
    .map(([tag]) => tag)
    .filter(tag => tag.includes(`${attribute}="${value}"`))
}

test('build uses the production domain by default and keeps previews out of search', () => {
  assert.equal(site.origin, origin)
  assert.equal(site.indexable, indexable)
})

test('each public page has crawlable content and unique, complete initial metadata', async () => {
  const titles = new Set()
  for (const path of getPublicPaths()) {
    const html = await readFile(outputFile(path), 'utf8')
    const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/)?.[1]
    assert.ok(head, `Missing head: ${path}`)
    assert.match(html, /<html\b[^>]*lang="fa"[^>]*dir="rtl"/)
    assert.match(html, /<h1[ >]/, `Missing visible heading: ${path}`)
    assert.match(html, /<script\b[^>]*type="module"/, `Missing React entry: ${path}`)
    assert.doesNotMatch(html, /<!--seo-head-->|<div id="root"><\/div>/)

    const title = head.match(/<title\b[^>]*>(.*?)<\/title>/)?.[1]
    assert.ok(title?.includes('کدکلید'), `Missing brand: ${path}`)
    assert.ok(!titles.has(title), `Duplicate title: ${path}`)
    titles.add(title)
    assert.equal(metaTags(head, 'name', 'description').length, 1)
    const robots = metaTags(head, 'name', 'robots')
    assert.equal(robots.length, 1)
    assert.ok(robots[0].includes(indexable ? 'content="index,follow,max-image-preview:large"' : 'content="noindex,follow"'))
    const canonical = [...head.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)]
    assert.equal(canonical.length, 1)
    assert.ok(canonical[0][0].includes(`href="${new URL(path, origin).href}"`))

    assert.ok(metaTags(head, 'property', 'og:url')[0]?.includes(new URL(path, origin).href))
    assert.ok(metaTags(head, 'property', 'og:image')[0]?.includes(`${origin}/og-image.png`))
    assert.ok(metaTags(head, 'name', 'twitter:card')[0]?.includes('summary_large_image'))
    const data = JSON.parse(head.match(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/)?.[1] ?? 'null')
    assert.equal(data['@context'], 'https://schema.org')
    for (const type of ['Organization', 'WebSite']) {
      const entity = data['@graph'].find(item => item['@type'] === type)
      assert.equal(entity.url, `${origin}/`)
      assert.ok(entity.alternateName.includes('CodeKilid'))
      assert.ok(entity.alternateName.includes('کدکیلید'))
    }
    const page = data['@graph'].find(item => item['@id'] === `${new URL(path, origin).href}#webpage`)
    assert.equal(page.inLanguage, 'fa-IR')
    const organization = data['@graph'].find(item => item['@type'] === 'Organization')
    await access(join('dist', new URL(organization.logo).pathname))
    for (const [, asset] of html.matchAll(/(?:src|href)="(\/(?:assets\/[^"?#]+|favicon\.svg|apple-touch-icon\.png))"/g)) {
      await access(join('dist', asset))
    }
  }
})

test('the shared 404 document has noindex and no homepage canonical', async () => {
  const html = await readFile('dist/404.html', 'utf8')
  assert.match(html, /name="robots" content="noindex,follow"/)
  assert.doesNotMatch(html, /rel="canonical"|application\/ld\+json/)
  assert.match(html, /صفحه پیدا نشد/)
})

test('sitemap contains only public canonical pages and robots advertises it in production', async () => {
  const robots = await readFile('dist/robots.txt', 'utf8')
  if (!indexable) {
    assert.doesNotMatch(robots, /Sitemap:/)
    await assert.rejects(access('dist/sitemap.xml'), { code: 'ENOENT' })
    return
  }
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`))
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url), getPublicPaths().map(path => new URL(path, origin).href))
  assert.doesNotMatch(sitemap, /\/404|\.html<\/loc>|\?service=/)
})

test('the social preview is a real PNG with the advertised dimensions', async () => {
  const image = await readFile('dist/og-image.png')
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a')
  assert.equal(image.readUInt32BE(16), 1200)
  assert.equal(image.readUInt32BE(20), 630)
})
