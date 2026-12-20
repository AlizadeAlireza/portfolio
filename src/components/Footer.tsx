import { Link } from 'react-router'
import Logo from './Logo'

const linkGroups = [
  {
    title: 'خدمات ما',
    links: [
      { label: 'توسعه وب', to: '/about#approach-title' },
      { label: 'طراحی رابط و تجربه کاربری', to: '/about#approach-title' },
      { label: 'یکپارچه‌سازی هوش مصنوعی', to: '/about#approach-title' },
      { label: 'وب ۳ و بلاکچین', to: '/about#approach-title' },
    ],
  },
  {
    title: 'آموزش و یادگیری',
    links: [
      { label: 'همه دوره‌ها', to: '/#courses' },
      { label: 'مبانی بلاکچین', to: '/#course-blockchain' },
      { label: 'سالیدیتی مقدماتی', to: '/#course-solidity-intro' },
      { label: 'سالیدیتی متوسط', to: '/#course-solidity-intermediate' },
    ],
  },
  {
    title: 'کدکلید',
    links: [
      { label: 'درباره ما', to: '/about' },
      { label: 'نمونه‌کارها', to: '/projects' },
      { label: 'آشنایی با تیم', to: '/about#team-title' },
      { label: 'تماس با ما', to: '/#contact' },
    ],
  },
]

export default function Footer() {
  const backToTop = () => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
  }

  return (
    <footer className="border-t border-[#e5e9f0] dark:border-divider bg-panel text-[#526581] dark:text-hero-muted" dir="rtl">
      <div className="mx-auto max-w-[1320px] px-5 pt-12 pb-6 sm:px-8 sm:pt-16 lg:pt-20">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.65fr_1.15fr_1fr_1fr_0.85fr] lg:gap-x-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" aria-label="کدکلید — صفحه اصلی" className="inline-block"><Logo /></Link>
            <p className="mt-5 max-w-sm text-sm leading-7">کدکلید، همراه شما در طراحی و توسعه محصولات دیجیتال؛ از تجربه کاربری و توسعه وب تا هوش مصنوعی و راهکارهای بلاکچین.</p>
            <Link to="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#ff8a0a] px-5 py-3 text-sm font-bold text-on-brand shadow-[0_6px_16px_#ff8a0a20] transition-colors hover:bg-[#e77600]">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d="M4 13v-1a8 8 0 0 1 16 0v5a4 4 0 0 1-4 4h-3M4 12H3v6h4v-6H4Zm16 0h1v6h-4v-6h3Z" /></svg>
              شروع گفت‌وگو <span aria-hidden="true">←</span>
            </Link>
            <p className="mt-5 text-xs font-semibold text-[#526581] dark:text-hero-muted">از ایده تا محصول، کنار شما هستیم.</p>
          </div>
          {linkGroups.slice(0, 2).map(group => <nav key={group.title} aria-label={`پاورقی؛ ${group.title}`}>
            <h2 className="mb-5 text-sm font-extrabold text-[#101828] dark:text-hero-ink">{group.title}</h2>
            <ul className="grid gap-3.5">{group.links.map(link => <li key={link.label}><Link to={link.to} className="text-sm leading-6 transition-colors hover:text-brand-accent dark:hover:text-brand-orange">{link.label}</Link></li>)}</ul>
          </nav>)}
          <div>
            <h2 className="mb-5 text-sm font-extrabold text-[#101828] dark:text-hero-ink">حوزه‌های تخصصی</h2>
            <ul className="grid gap-3.5 text-sm leading-6"><li>محصولات نرم‌افزاری SaaS</li><li>هوش مصنوعی و یادگیری ماشین</li><li>وب ۳ و بلاکچین</li><li>سامانه‌های مدیریت کسب‌وکار</li></ul>
          </div>
          <nav aria-label="پاورقی؛ کدکلید">
            <h2 className="mb-5 text-sm font-extrabold text-[#101828] dark:text-hero-ink">کدکلید</h2>
            <ul className="grid gap-3.5">{linkGroups[2].links.map(link => <li key={link.label}><Link to={link.to} className="text-sm leading-6 transition-colors hover:text-brand-accent dark:hover:text-brand-orange">{link.label}</Link></li>)}</ul>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-5 border-t border-[#e5e9f0] dark:border-divider pt-6 sm:mt-14 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-6 sm:text-sm">© کدکلید · تمامی حقوق محفوظ است.</p>
          <span className="text-xs text-[#526581] dark:text-hero-muted">طراحی با دقت، توسعه با هدف.</span>
          <button type="button" onClick={backToTop} className="inline-flex w-fit cursor-pointer items-center gap-3 rounded-full border border-[#e0e6ef] dark:border-divider bg-panel-muted px-4 py-2.5 text-xs font-semibold text-[#526581] dark:text-hero-muted transition-colors hover:border-brand-orange hover:text-brand-accent dark:hover:text-brand-orange">بازگشت به بالا <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4"><path d="m6 14 6-6 6 6" /></svg></button>
        </div>
      </div>
    </footer>
  )
}
