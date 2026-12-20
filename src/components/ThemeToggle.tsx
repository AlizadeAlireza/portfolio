import { useEffect, useRef, useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

function subscribeToTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

const readTheme = () => document.documentElement.dataset.theme === 'dark'
const serverTheme = () => false

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribeToTheme, readTheme, serverTheme)
  const override = useRef<Theme | null>(null)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('codekilid-theme')
      if (saved === 'light' || saved === 'dark') override.current = saved
    } catch {
      // The toggle still works for the current page with storage disabled.
    }

    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const syncTheme = () => {
      if (!override.current) document.documentElement.dataset.theme = preference.matches ? 'dark' : 'light'
    }
    preference.addEventListener('change', syncTheme)
    return () => preference.removeEventListener('change', syncTheme)
  }, [])

  function toggleTheme() {
    const next = readTheme() ? 'light' : 'dark'
    override.current = next
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('codekilid-theme', next)
    } catch {
      // The toggle still works for the current page with storage disabled.
    }
  }

  return (
    <button
      type="button"
      aria-label="حالت تاریک"
      aria-pressed={isDark}
      title={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
      onClick={toggleTheme}
      className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#d9dde3] text-hero-muted transition-colors hover:border-brand-orange hover:bg-brand-orange-tint hover:text-hero-ink motion-reduce:transition-none dark:border-divider dark:hover:border-brand-orange"
    >
      <svg aria-hidden="true" className="hidden size-5 dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" />
      </svg>
      <svg aria-hidden="true" className="size-5 dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />
      </svg>
    </button>
  )
}
