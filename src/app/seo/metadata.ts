import teamImage from '../../assets/team-hero-v2.webp'
import projectImage from '../../assets/kayar1.webp'
import type { StructuredData } from './structuredData'
import { buildStructuredData } from './structuredData'

declare const __SITE_ORIGIN__: string
declare const __SITE_INDEXABLE__: boolean

export const site = {
  name: 'کدکلید',
  origin: __SITE_ORIGIN__,
  indexable: __SITE_INDEXABLE__,
  language: 'fa',
  locale: 'fa_IR',
}

export type PageMetadata = {
  title: string
  description: string
  image?: { src: string; alt: string; width: number; height: number }
  pageType?: 'AboutPage' | 'CollectionPage'
  robots?: 'noindex,follow'
}

const teamPreview = {
  src: teamImage,
  alt: 'تیم طراحی و توسعه کدکلید',
  width: 1600,
  height: 763,
}

export const homeMetadata = {
  title: 'کدکلید | طراحی و توسعه نرم‌افزار',
  description: 'کدکلید در طراحی تجربه کاربری، توسعه وب، یکپارچه‌سازی هوش مصنوعی و راهکارهای وب ۳ به شما کمک می‌کند تا ایده‌تان را به محصول دیجیتال تبدیل کنید.',
} satisfies PageMetadata

export const aboutMetadata = {
  title: 'درباره کدکلید | تیم طراحی و توسعه نرم‌افزار',
  description: 'با اعضای تیم کدکلید و رویکرد ما به شناخت مسئله، طراحی تجربه کاربری و توسعه محصولات دیجیتال آشنا شوید.',
  pageType: 'AboutPage',
} satisfies PageMetadata

export const projectsMetadata = {
  title: 'نمونه‌کارهای کدکلید | پروژه‌ها و طرح‌های نرم‌افزاری',
  description: 'پلتفرم ورزشی کایار، سابقه همکاری در KIP Protocol، سامانه املاک و پیش‌نمایش طرح‌های نرم‌افزاری کدکلید را بررسی کنید.',
  pageType: 'CollectionPage',
  image: { src: projectImage, alt: 'نمای رابط کاربری پلتفرم ورزشی کایار', width: 1280, height: 1169 },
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
  const robots = path && site.indexable ? 'index,follow' : 'noindex,follow'
  const tags: HeadTag[] = [
    { tag: 'title', text: metadata.title },
    { tag: 'meta', attrs: { name: 'description', content: metadata.description } },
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
  const image = metadata.image ?? teamPreview
  const imageUrl = new URL(image.src, site.origin).href
  tags.push({ tag: 'link', attrs: { rel: 'canonical', href: canonical } })
  openGraph('url', canonical)
  openGraph('image', imageUrl)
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
