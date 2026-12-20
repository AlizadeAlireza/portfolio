import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Props = {
  project: { id: string; title: string; category: string; summary: string; tags: string[]; role?: string; period?: string; contributions?: { title: string; description: string }[] }
  preview?: ReactNode
  galleryImages?: { src: string; preview: string; alt: string; caption: string; width: number; height: number }[]
}

export default function ProjectSpotlight({ project, preview, galleryImages = [] }: Props) {
  const [selected, setSelected] = useState(0)
  const features = ['نمای کلی و گالری تصاویر', ...(project.contributions?.map(contribution => contribution.title) ?? project.tags)]

  return (
    <article aria-labelledby={`spotlight-${project.id}`}>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 dark:border-emerald-400/30 bg-emerald-50 dark:bg-emerald-400/15 px-3 py-1 text-xs text-emerald-700 dark:text-emerald-300"><span className="size-1.5 rounded-full bg-emerald-500" />معرفی پروژه</span>
          <h2 id={`spotlight-${project.id}`} lang={project.id === 'kip-protocol' ? 'en' : undefined} className="mt-2 text-2xl leading-relaxed font-black text-[#101828] dark:text-hero-ink sm:text-3xl">{project.title}</h2>
          {project.role && <p className="mt-2 text-sm text-[#526581] dark:text-hero-muted"><bdi>{project.role}</bdi> · <bdi>{project.period}</bdi></p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`#gallery-${project.id}`} className="rounded-xl bg-[#ff8a0a] px-5 py-3 text-sm font-bold text-on-brand hover:bg-[#e77600]">مشاهده پروژه ↙</a>
          <Link to="/#contact" className="rounded-xl border border-[#ccd7e7] dark:border-divider px-5 py-3 text-sm font-bold text-[#101828] dark:text-hero-ink hover:bg-white dark:hover:bg-panel">{project.contributions ? 'گفت‌وگو درباره همکاری' : 'درخواست دمو'}</Link>
        </div>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(240px,1fr)_minmax(0,2fr)]">
        <div className="grid gap-2" role="group" aria-label={`قابلیت‌های ${project.title}`}>
          {features.map((feature, index) => <button key={feature} type="button" aria-pressed={selected === index} aria-controls={`gallery-${project.id}`} onClick={() => setSelected(index)} className={`cursor-pointer rounded-2xl border px-4 py-4 text-right transition-colors ${selected === index ? 'border-[#ffb56b] bg-[#fff0e2] dark:bg-brand-orange-tint' : 'border-[#dfe6f0] dark:border-divider bg-panel hover:border-[#ffb56b]'}`}><span className={`block text-sm font-bold ${selected === index ? 'text-brand-accent dark:text-brand-orange' : 'text-[#101828] dark:text-hero-ink'}`}>{String(index + 1).padStart(2, '0')}. {feature}</span><span className="mt-1 block text-xs leading-6 text-[#526581] dark:text-hero-muted">{project.contributions ? (index === 0 ? 'معرفی پروژه و مشارکت‌ها' : 'جزئیات مشارکت در پروژه') : index === 0 ? 'آشنایی با محیط و قابلیت‌های سامانه' : `${feature} در یک فضای یکپارچه`}</span></button>)}
        </div>
        <div id={`gallery-${project.id}`} className="min-w-0 scroll-mt-24 rounded-[26px] border border-[#dfe6f0] dark:border-divider bg-panel p-5 shadow-[0_14px_24px_-16px_#17223860] sm:p-8">
          <p className="text-xs font-bold text-brand-accent dark:text-brand-orange">گالری و قابلیت‌های پروژه</p>
          <h3 className="mt-1 mb-5 text-xl font-black text-[#101828] dark:text-hero-ink">{features[selected]}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {preview && <figure className="min-w-0 overflow-hidden rounded-2xl border border-[#dfe6f0] dark:border-divider bg-[#f1f5f9] dark:bg-panel-muted">{preview}<figcaption className="px-3 py-3 text-xs font-semibold text-[#344054] dark:text-hero-ink">{project.contributions ? `مشارکت در ${project.title}` : `داشبورد ${project.category}`}</figcaption></figure>}
            {galleryImages.map(galleryImage => <figure key={galleryImage.src} className="min-w-0 overflow-hidden rounded-2xl border border-[#dfe6f0] dark:border-divider bg-[#f1f5f9] dark:bg-panel-muted">
              <a href={galleryImage.src} target="_blank" rel="noreferrer" aria-label={`${galleryImage.caption}؛ مشاهده تصویر کامل`}><img src={galleryImage.preview} srcSet={`${galleryImage.preview} 640w, ${galleryImage.src} ${galleryImage.width}w`} sizes="(min-width: 1240px) 340px, (min-width: 640px) 42vw, 85vw" alt={galleryImage.alt} width={galleryImage.width} height={galleryImage.height} loading="lazy" decoding="async" className="block h-auto w-full" /></a>
              <figcaption className="px-3 py-3 text-xs font-semibold text-[#344054] dark:text-hero-ink">{galleryImage.caption}</figcaption>
            </figure>)}
            <div className={`flex flex-col self-start rounded-2xl border border-[#dfe6f0] dark:border-divider bg-[#f1f5f9] dark:bg-panel-muted p-4 ${galleryImages.length > 0 ? 'sm:col-span-2' : ''}`} aria-live="polite"><div><h4 className="text-sm font-bold text-[#101828] dark:text-hero-ink">{features[selected]}</h4><p className="mt-2 text-sm leading-6 text-[#596579] dark:text-hero-muted">{selected === 0 ? project.summary : project.contributions?.[selected - 1]?.description ?? `بخش ${features[selected]}، یکی از قابلیت‌های ${project.title} برای سازمان‌دهی و پیگیری فعالیت‌های روزانه است.`}</p></div><span className="mt-3 text-xs text-[#526581] dark:text-hero-muted">{project.category}{project.period ? ` · ${project.period}` : ' · کدکلید'}</span></div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">{project.tags.map(tag => <li key={tag} className="rounded-xl bg-[#f7f9fb] dark:bg-panel-muted px-3 py-3 text-xs leading-6 font-semibold text-[#344054] dark:text-hero-ink">✓ {tag}</li>)}</ul>
        </div>
      </div>
    </article>
  )
}
