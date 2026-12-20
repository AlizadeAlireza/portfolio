import useTypingCycle from "./useTypingCycle";

const industries = [
  {
    title: "SaaS",
    description: "راهکارهای ابری مقیاس‌پذیر با دسترس‌پذیری بالا که به حفظ کاربران کمک می‌کنند.",
    specialties: ["CRM", "Enterprise"],
  },
  {
    title: "AI & ML",
    description: "ابزارهای یادگیری ماشین برای تحلیل داده‌ها و خودکارسازی کارهای روزمره در تیم‌های بازاریابی و منابع انسانی.",
    specialties: ["AI Marketing", "HR & AI"],
  },
  {
    title: "Web 3, Blockchain",
    description: "برنامه‌های غیرمتمرکز و قراردادهای هوشمند برای امور مالی، بازی و خدمات دیجیتال.",
    specialties: ["DApps", "DeFi", "Play2Earn"],
  },
];

const performancePhrases = ["پاسخ‌گویی سریع", "پردازش پایدار", "مقیاس‌پذیری خودکار"];
const performancePhraseLengths = performancePhrases.map((phrase) => phrase.length);

const codeLines = [
  <><span className="text-[#803ac4] dark:text-purple-300">import</span> {"{ "}<span className="text-[#087a89] dark:text-cyan-300">IndustrySuite</span>{" }"}</>,
  <>  <span className="text-[#803ac4] dark:text-purple-300">from</span> <span className="text-[#237451] dark:text-emerald-300">'@core/suite'</span>;</>,
  "",
  <><span className="text-[#803ac4] dark:text-purple-300">const</span> stack = <span className="text-[#803ac4] dark:text-purple-300">new</span></>,
  <>  <span className="text-[#087a89] dark:text-cyan-300">IndustrySuite</span>({"{"}</>,
  <>    domains: <span className="text-[#a85015] dark:text-brand-orange">['SaaS', 'AI',</span></>,
  <>      <span className="text-[#a85015] dark:text-brand-orange">'Web3'</span>],</>,
  <>    security: <span className="text-[#a85015] dark:text-brand-orange">'enterprise'</span>,</>,
  <>    compliance: <span className="text-[#a85015] dark:text-brand-orange">true</span></>,
  <>  {"}"});</>,
  "",
  <>stack.<span className="text-[#087a89] dark:text-cyan-300">launch</span>(market);</>,
];

function PerformanceBadge() {
  const { index, visible } = useTypingCycle(performancePhraseLengths, 65);
  const phrase = performancePhrases[index];

  return (
    <span className="flex items-center justify-center gap-2 rounded-xl bg-panel px-2 py-3 text-center shadow-[0_4px_14px_#09152d12]">
      <span className="grid min-w-0">
        {performancePhrases.map((label) => (
          <span key={label} className="invisible col-start-1 row-start-1 pe-0.5">
            {label}
          </span>
        ))}
        <span className="col-start-1 row-start-1 self-center">
          {phrase.slice(0, visible)}
          {visible < phrase.length && (
            <span className="ms-px inline-block h-[0.9em] w-px animate-pulse bg-brand-orange align-[-0.06em] motion-reduce:hidden" />
          )}
        </span>
      </span>
      <span className="size-2 shrink-0 rounded-full bg-brand-orange motion-safe:animate-performance-dot" />
    </span>
  );
}

function IndustryArtwork() {
  return (
    <div aria-hidden="true" className="w-full max-w-[20rem] justify-self-center">
      <div
        dir="ltr"
        className="overflow-hidden rounded-xl border border-white dark:border-divider bg-[#fcfdff] dark:bg-panel font-mono shadow-[0_12px_42px_#8a5a331c]"
      >
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[#e9edf3] dark:border-divider bg-[#f3f6fa] dark:bg-panel-hover px-3 py-2.5 text-[0.65rem] font-semibold min-[24rem]:px-4">
          <div className="flex gap-1.5 *:size-2 *:rounded-full">
            <span className="bg-[#ef605a]" />
            <span className="bg-[#f5b62e]" />
            <span className="bg-[#21bd7a]" />
          </div>
          <span className="rounded bg-panel px-2 py-0.5 whitespace-nowrap text-hero-muted">
            <span className="text-[#a85015] dark:text-brand-orange">◆</span> tech-stack.ts
          </span>
          <span className="flex items-center justify-self-end gap-1 text-[#237451] dark:text-emerald-300">
            <span className="size-1.5 rounded-full bg-[#21bd7a]" /> LIVE
          </span>
        </div>
        <div className="py-3 text-[clamp(0.625rem,3vw,0.75rem)] leading-[1.7] min-[24rem]:py-4">
          {codeLines.map((line, index) => (
            <div key={index} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline">
              <span className="border-r border-[#e9edf3] dark:border-divider pr-2 text-right text-[#526581] dark:text-hero-muted">
                {index + 1}
              </span>
              <code className="min-w-0 px-2 whitespace-pre-wrap [overflow-wrap:anywhere]">
                {line}
              </code>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs leading-tight font-bold">
        <PerformanceBadge />
        <span className="flex items-center justify-center gap-2 rounded-xl bg-panel px-2 py-3 text-center shadow-[0_4px_14px_#09152d12]">
          آماده انتشار
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand-orange-tint text-[#a85015] dark:text-brand-orange">✓</span>
        </span>
      </div>
    </div>
  );
}

export default function IndustryExpertise() {
  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="industry-expertise-title"
      className="scroll-mt-24 bg-[#faf9f7] dark:bg-panel-muted bg-[radial-gradient(ellipse_at_22%_76%,var(--color-brand-orange-tint),transparent_42%)] py-12 text-hero-ink sm:py-16 lg:py-[4.5rem]"
    >
      <div className="mx-auto w-[min(100%-2.5rem,68rem)]">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-2 text-sm font-bold text-[#a85015] dark:text-brand-orange sm:text-base">تخصص در هر صنعت</p>
          <h2
            id="industry-expertise-title"
            className="text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.25] font-extrabold"
          >
            تجربه ما با بازار شما مطابقت دارد
          </h2>
          <p className="mt-3 text-base leading-relaxed text-hero-muted sm:text-lg">
            برای بازارهای مختلف، راهکارهای نرم‌افزاری مقیاس‌پذیر می‌سازیم و فناوری
            متناسب با نیازهای هر محصول را انتخاب می‌کنیم.
          </p>
        </div>

        <div className="mt-6 grid items-center gap-8 md:mt-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.1fr)] md:gap-[clamp(2rem,7vw,8rem)]">
          <ul dir="ltr" lang="en" className="min-w-0 font-system">
            {industries.map(({ title, description, specialties }) => (
              <li
                key={title}
                tabIndex={0}
                className="group/industry flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-[#e1e5eb] dark:border-divider py-6 last:border-transparent hover:border-brand-orange focus-visible:border-brand-orange focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a85015] dark:focus-visible:outline-brand-orange motion-safe:transition-colors sm:py-8"
              >
                <div className="min-w-0 flex-[1_1_13rem]">
                  <h3 className="text-xl leading-tight font-extrabold text-[#132c57] dark:text-hero-ink group-hover/industry:text-brand-accent group-focus-visible/industry:text-brand-accent motion-safe:transition-colors sm:text-[clamp(1.375rem,2.3vw,1.875rem)]">
                    {title}
                    <span
                      aria-hidden="true"
                      className="ms-2 inline-block font-normal opacity-0 group-hover/industry:opacity-100 group-focus-visible/industry:opacity-100 motion-safe:transition-opacity"
                    >
                      ↗
                    </span>
                  </h3>
                  <div className="grid grid-rows-[0fr] opacity-0 group-hover/industry:grid-rows-[1fr] group-hover/industry:opacity-100 group-focus-visible/industry:grid-rows-[1fr] group-focus-visible/industry:opacity-100 motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-200 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100">
                    <div className="min-h-0 overflow-hidden">
                      <p lang="fa" dir="rtl" className="mt-2 max-w-[46ch] font-sans text-sm leading-relaxed text-hero-muted">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {specialties.map((specialty) => (
                    <li
                      key={specialty}
                      className="rounded-lg bg-[#eaeff5] dark:bg-panel-hover px-3 py-2 text-sm font-semibold whitespace-nowrap text-[#24466d] dark:text-hero-ink group-hover/industry:bg-brand-orange group-hover/industry:text-hero-ink dark:group-hover/industry:text-on-brand group-focus-visible/industry:bg-brand-orange group-focus-visible/industry:text-hero-ink dark:group-focus-visible/industry:text-on-brand motion-safe:transition-colors sm:px-4"
                    >
                      {specialty}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <IndustryArtwork />
        </div>
      </div>
    </section>
  );
}
