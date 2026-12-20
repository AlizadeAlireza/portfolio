export default function MotionToggle({ paused, onToggle }: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-label="توقف حرکت‌های تزئینی"
      aria-pressed={paused}
      title={paused ? 'ادامه حرکت‌های تزئینی' : 'توقف حرکت‌های تزئینی'}
      onClick={onToggle}
      className="inline-grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg border border-[#d9dde3] text-hero-muted hover:border-brand-orange hover:bg-brand-orange-tint dark:border-divider motion-reduce:hidden sm:size-9"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-4">
        <path d={paused ? 'm9 5 11 7-11 7V5Z' : 'M9 5v14m6-14v14'} />
      </svg>
    </button>
  )
}
