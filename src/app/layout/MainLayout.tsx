import { useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import MobileNavigation from '../../components/MobileNavigation'
import WebDevelopmentModal from '../../features/services/components/WebDevelopmentModal'

export default function MainLayout() {
  const { pathname, hash, key } = useLocation()
  const isHome = pathname === '/'
  const isShowcase = isHome || pathname === '/projects' || pathname === '/about'

  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    else if (pathname !== '/') {
      const target = document.getElementById(hash.slice(1))
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
    }
  }, [pathname, hash, key])

  return (
    <div className="flex min-h-dvh flex-col bg-canvas pb-[calc(112px+env(safe-area-inset-bottom))] text-[#303030] dark:text-hero-ink md:pb-0">
      <a href="#main-content" className="absolute top-2 left-4 z-20 -translate-y-[180%] rounded-lg bg-panel px-5 py-3 text-[#242424] dark:text-hero-ink focus:translate-y-0">رفتن به محتوا</a>
      <Header />
      <main id="main-content" className={isShowcase ? 'flex-1' : 'mx-auto w-full max-w-6xl flex-1 px-6 py-16'} tabIndex={-1} dir="rtl">
        <Outlet />
      </main>
      <Footer />
      <MobileNavigation />
      <WebDevelopmentModal />
    </div>
  )
}
