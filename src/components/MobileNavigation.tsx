import { Link } from 'react-router'

const items = [
  { to: '/', label: 'خانه', path: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V10Z' },
  { to: '/#services', label: 'خدمات', path: 'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z' },
  { to: '/projects', label: 'نمونه‌کارها', path: 'M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 11l9 5 9-5M3 7h18v13H3V7Zm9 7v4' },
  { to: '/#courses', label: 'دوره‌ها', path: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7' },
  { to: '/about', label: 'درباره ما', path: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.87M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-7.87a4 4 0 0 1 0 7.75' },
]

export default function MobileNavigation({ pathname, hash }: { pathname: string; hash: string }) {
  return (
    <nav aria-label="ناوبری پایین صفحه" dir="rtl" className="fixed inset-x-4 bottom-[calc(16px+env(safe-area-inset-bottom))] z-30 mx-auto grid max-w-md grid-cols-5 gap-1 rounded-[28px] border border-white/40 dark:border-divider bg-panel px-2 py-1.5 shadow-[0_8px_40px_#09152d24] md:hidden">
      {items.map(item => {
        const active = item.to === '/' ? pathname === '/' && !hash
          : item.to.startsWith('/#') ? `${pathname}${hash}` === item.to
          : pathname === item.to || pathname.startsWith(`${item.to}/`)
        return (
          <Link key={item.to} to={item.to} aria-label={item.label} aria-current={active ? (item.to.includes('#') ? 'location' : 'page') : undefined} className={`flex min-h-10 min-w-0 items-center justify-center rounded-full px-1 py-1 transition-colors motion-reduce:transition-none ${active ? 'bg-orange-50 dark:bg-brand-orange-tint text-[#b65b0c] dark:text-brand-orange' : 'text-[#68758a] dark:text-hero-muted hover:bg-slate-50 dark:hover:bg-panel-hover hover:text-[#101828] dark:hover:text-hero-ink'}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2 : 1.7} strokeLinecap="round" strokeLinejoin="round" className="size-5"><path d={item.path} /></svg>
          </Link>
        )
      })}
    </nav>
  )
}
