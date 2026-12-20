import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import MobileNavigation from '../../components/MobileNavigation'
import { MotionPaused } from './MotionPreference'
import { usePageHead } from '../seo/usePageHead'

const subscribeToHydration = () => () => {}
const clientSnapshot = () => true
const serverSnapshot = () => false

const WebDevelopmentModal = lazy(() => import('../../features/services/components/WebDevelopmentModal'))

export default function MainLayout() {
  const { pathname, hash, search } = useLocation()
  const path = pathname.replace(/\/+$/, '').toLowerCase() || '/'
  const isShowcase = path === '/' || path === '/projects' || path === '/about'
  const hydrated = useSyncExternalStore(subscribeToHydration, clientSnapshot, serverSnapshot)
  const [motionPaused, setMotionPaused] = useState(false)
  const toggleMotion = () => setMotionPaused(value => !value)
  const mainRef = useRef<HTMLElement>(null)
  const previous = useRef({ pathname, hash })

  usePageHead(pathname)

  useEffect(() => {
    const changed = pathname !== previous.current.pathname || hash !== previous.current.hash
    previous.current = { pathname, hash }
    if (!hash) {
      if (changed) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
        mainRef.current?.focus({ preventScroll: true })
      }
      return
    }

    const target = document.getElementById(hash.slice(1))
    if (changed) target?.focus({ preventScroll: true })
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target?.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' })
  }, [pathname, hash])

  return (
    <MotionPaused.Provider value={motionPaused}>
      <div data-motion-paused={motionPaused} className="flex min-h-dvh flex-col bg-canvas pb-[calc(112px+env(safe-area-inset-bottom))] text-[#303030] dark:text-hero-ink md:pb-0">
        <a href="#main-content" className="fixed top-2 start-4 z-40 -translate-y-[180%] rounded-lg bg-panel px-5 py-3 text-[#242424] dark:text-hero-ink focus:translate-y-0">رفتن به محتوا</a>
        <Header motionPaused={motionPaused} onMotionToggle={toggleMotion} />
        <main id="main-content" ref={mainRef} className={isShowcase ? 'flex-1' : 'mx-auto w-full max-w-6xl flex-1 px-6 py-16'} tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
        <MobileNavigation pathname={path} hash={hydrated ? hash : ''} />
        {hydrated && new URLSearchParams(search).has('service') && (
          <Suspense fallback={null}><WebDevelopmentModal motionPaused={motionPaused} onMotionToggle={toggleMotion} /></Suspense>
        )}
      </div>
    </MotionPaused.Provider>
  )
}
