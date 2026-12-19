import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  const [hasOverride, setHasOverride] = useState(() => {
    try {
      const saved = localStorage.getItem('codekilid-theme')
      return saved === 'light' || saved === 'dark'
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (hasOverride) return
    const preference = window.matchMedia('(prefers-color-scheme: dark)')
    const syncTheme = () => {
      const next = preference.matches ? 'dark' : 'light'
      document.documentElement.dataset.theme = next
      setTheme(next)
    }
    preference.addEventListener('change', syncTheme)
    syncTheme()
    return () => preference.removeEventListener('change', syncTheme)
  }, [hasOverride])

  const isDark = theme === 'dark'

  function toggleTheme() {
    const next = isDark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    setHasOverride(true)
    try {
      localStorage.setItem('codekilid-theme', next)
    } catch {
      // The toggle still works for the current page when storage is disabled.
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
      <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {isDark
          ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42" /></>
          : <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />}
      </svg>
    </button>
  )
}
