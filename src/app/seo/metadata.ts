import type { StructuredData } from './structuredData'
import { buildStructuredData } from './structuredData'

declare const __SITE_ORIGIN__: string
declare const __SITE_INDEXABLE__: boolean

export const site = {
  name: 'کدکلید',
  alternateName: ['CodeKilid', 'کدکیلید', 'کد کیلید'],
  origin: __SITE_ORIGIN__,
  indexable: __SITE_INDEXABLE__,
  language: 'fa-IR',
  locale: 'fa_IR',
}

export type PageMetadata = {
  title: string
  description: string
  image?: { src: string; alt: string; width: number; height: number; type?: string }
  pageType?: 'AboutPage' | 'CollectionPage'
  robots?: 'noindex,follow'
}

const brandPreview = {
  src: '/og-image.png',
  alt: 'کدکلید (CodeKilid)؛ طراحی سایت و توسعه نرم‌افزار',
  width: 1200,
  height: 630,
  type: 'image/png',
}

export const homeMetadata = {
  title: 'کدکلید | CodeKilid | طراحی سایت و توسعه نرم‌افزار',
  description: 'کدکلید (CodeKilid)؛ طراحی سایت، توسعه اپلیکیشن و محصولات نرم‌افزاری با تخصص در تجربه کاربری، هوش مصنوعی و بلاکچین. از ایده تا محصول همراه شما هستیم.',
} satisfies PageMetadata

export const aboutMetadata = {
  title: 'درباره تیم کدکلید | CodeKilid',
  description: 'با اعضای تیم کدکلید و رویکرد ما به شناخت مسئله، طراحی تجربه کاربری و توسعه محصولات دیجیتال آشنا شوید.',
  pageType: 'AboutPage',
} satisfies PageMetadata

export const projectsMetadata = {
  title: 'نمونه‌کارها و پروژه‌های کدکلید | CodeKilid',
  description: 'پلتفرم ورزشی کایار، سابقه همکاری در KIP Protocol، سامانه املاک و پیش‌نمایش طرح‌های نرم‌افزاری کدکلید را بررسی کنید.',
  pageType: 'CollectionPage',
} satisfies PageMetadata

export const notFoundMetadata = {
  title: 'صفحه پیدا نشد | کدکلید',
  description: 'صفحه موردنظر پیدا نشد. از صفحه اصلی کدکلید به خدمات، دوره‌ها و نمونه‌کارها دسترسی دارید.',
  robots: 'noindex,follow',
} satisfies PageMetadata

type HeadTag =
  | { tag: 'title'; text: string }
  | { tag: 'meta'; attrs: { name: string; content: string } | { property: string; content: string } }
  | { tag: 'link'; attrs: { rel: 'canonical'; href: string } }
  | { tag: 'script'; data: StructuredData }

export function headTags(path: string | undefined, metadata: PageMetadata): HeadTag[] {
  const robots = path && site.indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow'
  const tags: HeadTag[] = [
    { tag: 'title', text: metadata.title },
    { tag: 'meta', attrs: { name: 'description', content: metadata.description } },
    { tag: 'meta', attrs: { name: 'author', content: 'CodeKilid' } },
    { tag: 'meta', attrs: { name: 'robots', content: metadata.robots ?? robots } },
  ]

  if (!path) return tags

  const openGraph = (property: string, content: string) => tags.push({ tag: 'meta', attrs: { property: `og:${property}`, content } })
  const twitter = (name: string, content: string) => tags.push({ tag: 'meta', attrs: { name: `twitter:${name}`, content } })
  openGraph('title', metadata.title)
  openGraph('description', metadata.description)
  openGraph('type', 'website')
  openGraph('site_name', site.name)
  openGraph('locale', site.locale)
  twitter('title', metadata.title)
  twitter('description', metadata.description)

  if (!site.origin) return tags

  const canonical = new URL(path, site.origin).href
  const image = metadata.image ?? brandPreview
  const imageUrl = new URL(image.src, site.origin).href
  tags.push({ tag: 'link', attrs: { rel: 'canonical', href: canonical } })
  openGraph('url', canonical)
  openGraph('image', imageUrl)
  if (image.type) openGraph('image:type', image.type)
  openGraph('image:alt', image.alt)
  openGraph('image:width', String(image.width))
  openGraph('image:height', String(image.height))
  twitter('card', 'summary_large_image')
  twitter('image', imageUrl)
  twitter('image:alt', image.alt)
  tags.push({
    tag: 'script',
    data: buildStructuredData(site, canonical, metadata),
  })
  return tags
}
