import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import Logo from './Logo'
import MotionToggle from './MotionToggle'
import ServicesDropdown from './ServicesDropdown'
import ThemeToggle from './ThemeToggle'

const navigationLink =
  'whitespace-nowrap decoration-brand-orange decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline'

export default function Header({ motionPaused, onMotionToggle }: { motionPaused: boolean; onMotionToggle: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header
      className="sticky top-0 z-20 mx-auto flex min-h-[68px] w-full max-w-[1440px] items-center gap-1.5 rounded-2xl border-b border-[#303030]/5 dark:border-divider bg-canvas/85 px-2 py-1.5 sm:px-5 text-[#303030] dark:text-hero-ink backdrop-blur-md sm:gap-6 lg:min-h-[76px] lg:gap-[42px] lg:px-[26px]"
      onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          closeMenu()
          menuButton.current?.focus()
        }
      }}
      dir="rtl"
    >
      <Link to="/" aria-label="کدکلید — صفحه اصلی" className="shrink-0" onClick={closeMenu}>
        <Logo />
      </Link>
      <button
        type="button"
        ref={menuButton}
        id="mobile-menu-trigger"
        className="flex size-9 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 md:hidden"
        aria-label={menuOpen ? 'بستن فهرست' : 'باز کردن فهرست'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="h-0.5 w-[22px] bg-current" />
        <span className="h-0.5 w-[22px] bg-current" />
        <span className="h-0.5 w-[22px] bg-current" />
      </button>
      <nav
        id="main-navigation"
        aria-label="منوی اصلی"
        className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-3 top-full z-10 flex-col gap-4 rounded-2xl border border-[#e6e3ef] dark:border-divider bg-canvas p-4 text-[15px] font-semibold shadow-[0_12px_28px_#0001] md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:text-[15px] md:shadow-none lg:gap-[clamp(20px,2.5vw,36px)] lg:text-base`}
      >
        <ServicesDropdown onNavigate={closeMenu} />
        <NavLink to="/projects" className={navigationLink} onClick={closeMenu}>نمونه‌کارها</NavLink>
        <Link to="/#courses" className={navigationLink} onClick={closeMenu}>دوره‌ها</Link>
        <NavLink to="/about" className={navigationLink} onClick={closeMenu}>درباره ما</NavLink>
      </nav>
      <div className="ms-auto flex items-center gap-1 sm:gap-3">
        <MotionToggle paused={motionPaused} onToggle={onMotionToggle} />
        <ThemeToggle />
        <Link
          to="/#contact"
          className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1 rounded-lg border border-brand-orange bg-transparent px-2.5 py-1 text-[13px] font-bold whitespace-nowrap text-brand-accent transition-colors duration-200 hover:bg-brand-orange hover:text-on-brand motion-reduce:transition-none sm:gap-1.5 sm:px-3 sm:text-sm lg:px-4 lg:text-[15px] dark:hover:text-on-brand"
          onClick={closeMenu}
        >
          تماس با ما
          <svg
            aria-hidden="true"
            className="size-3.5 shrink-0 lg:size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 12H4m7 7-7-7 7-7" />
          </svg>
        </Link>
      </div>
    </header>
  )
}
