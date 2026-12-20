import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'

const services = [
  { key: 'web3-blockchain', title: 'وب ۳ و بلاکچین', description: 'توسعه قراردادهای هوشمند و اپلیکیشن‌های غیرمتمرکز', color: 'bg-purple-50 dark:bg-purple-400/15 text-purple-600 dark:text-purple-300', path: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9' },
  { key: 'ai-integration', title: 'یکپارچه‌سازی هوش مصنوعی', description: 'افزودن قابلیت‌های هوشمند و مدل‌های زبانی به محصول شما', color: 'bg-emerald-50 dark:bg-emerald-400/15 text-emerald-600 dark:text-emerald-300', path: 'm12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z' },
  { key: 'web-development', title: 'توسعه وب', description: 'طراحی و توسعه وب‌سایت‌ها و وب‌اپلیکیشن‌های سریع و مقیاس‌پذیر', color: 'bg-blue-50 dark:bg-blue-400/15 text-blue-600 dark:text-blue-300', path: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18' },
  { key: 'ui-ux-design', title: 'طراحی رابط و تجربه کاربری', description: 'طراحی تجربه‌های ساده و کاربردی برای محصولات دیجیتال', color: 'bg-pink-50 dark:bg-pink-400/15 text-pink-600 dark:text-pink-300', path: 'm15 5 4 4M4 20l4-1L21 6l-4-4L4 15v5ZM4 4l4 4m8 8 4 4M2 6l4-4m12 20 4-4' },
]

export default function ServicesDropdown({ onNavigate }: { onNavigate: () => void }) {
  const location = useLocation()
  const serviceLocation = (key: string) => {
    const search = new URLSearchParams(location.search)
    search.set('service', key)
    return { pathname: location.pathname, search: `?${search}`, hash: location.hash }
  }
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  useEffect(() => () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current)
  }, [])

  useEffect(() => {
    if (!open) return
    const dismiss = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <div
      ref={containerRef}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return
        cancelClose()
        setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return
        cancelClose()
        closeTimer.current = setTimeout(() => {
          if (!containerRef.current?.contains(document.activeElement)) setOpen(false)
        }, 180)
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation()
          setOpen(false)
          buttonRef.current?.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        id="services-trigger"
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="services-dropdown"
        onClick={(event) => {
          cancelClose()
          if (event.detail === 0 || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            setOpen((value) => !value)
          }
        }}
        className={`flex cursor-pointer items-center gap-2 whitespace-nowrap hover:text-brand-accent ${open ? 'text-brand-accent' : ''}`}
      >
        خدمات
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`size-4 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div id="services-dropdown" hidden={!open} className="mt-3 grid gap-2 rounded-2xl border border-[#e6e3ef] dark:border-divider bg-panel p-3 md:absolute md:inset-x-5 md:top-full md:mt-2 md:grid-cols-2 md:gap-4 md:rounded-[28px] md:p-7 md:shadow-[0_20px_50px_#09152d20] lg:grid-cols-4 lg:p-9">
        {open && services.map((service) => (
          <Link
            key={service.title}
            to={serviceLocation(service.key)}
            onClick={() => { setOpen(false); onNavigate() }}
            className="rounded-2xl p-3 transition-colors hover:bg-orange-50/60 dark:hover:bg-brand-orange-tint focus-visible:outline-2 focus-visible:outline-brand-orange motion-reduce:transition-none"
          >
            <span className={`mb-3 flex size-12 items-center justify-center rounded-2xl ${service.color}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-6"><path d={service.path} /></svg>
            </span>
            <span className="block text-base font-bold text-brand-accent dark:text-brand-orange">{service.title}</span>
            <span className="mt-1.5 block text-sm leading-6 font-normal text-[#41536e] dark:text-hero-muted">{service.description}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
