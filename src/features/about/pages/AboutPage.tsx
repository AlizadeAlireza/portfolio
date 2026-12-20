import { Link } from 'react-router'
import teamHero from '../../../assets/team-hero-v2.webp'
import teamHeroSmall from '../../../assets/team-hero-v2-800.webp'
import HeroTechWaves from '../../home/components/HeroTechWaves'
import TeamSection from '../components/TeamSection'

const values = [
  { number: '۰۱', title: 'اول مسئله، بعد راه‌حل', description: 'قبل از شروع طراحی و کدنویسی، نیاز کسب‌وکار و تجربه کاربران را بررسی می‌کنیم تا مسیر ساخت محصول روشن باشد.' },
  { number: '۰۲', title: 'همکاری نزدیک و شفاف', description: 'در طول مسیر با شما در ارتباط می‌مانیم؛ تصمیم‌ها، پیشرفت کار و قدم بعدی را با هم مرور می‌کنیم.' },
  { number: '۰۳', title: 'ساختن برای ادامه مسیر', description: 'به خوانایی کد، تجربه کاربری و امکان توسعه فکر می‌کنیم تا محصول همراه با نیازهای شما رشد کند.' },
]

export default function AboutPage() {
  return (
    <div>
      <section aria-labelledby="about-title" className="mx-auto w-full max-w-[1440px] px-3 pt-5 sm:px-5 sm:pt-8">
        <div className="relative isolate overflow-hidden rounded-[28px] bg-[#020819] text-white sm:rounded-[36px]">
          <div className="relative px-6 pt-10 sm:px-10 sm:pt-14 lg:flex lg:min-h-[590px] lg:items-center lg:px-14 lg:py-16 xl:min-h-[650px] xl:px-20">
            <div className="max-w-xl lg:w-[43%]">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-orange-200"><span className="size-1.5 rounded-full bg-brand-orange" />درباره کدکلید</span>
              <h1 id="about-title" className="mt-5 text-[clamp(34px,3.8vw,54px)] leading-[1.5] font-black">پشت هر محصول خوب،<br /><span className="text-brand-orange">یک تیم همراه است.</span></h1>
              <p className="mt-5 text-base leading-8 text-slate-300">ما در کدکلید، طراحی و توسعه را کنار هم قرار می‌دهیم تا ایده‌ها به محصولات دیجیتال کاربردی تبدیل شوند. از شناخت مسئله تا ساخت و بهبود محصول، کنار شما هستیم.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/projects" className="inline-flex items-center gap-4 rounded-xl bg-brand-orange px-5 py-3 text-sm font-bold text-on-brand transition-colors hover:bg-orange-300">نمونه‌کارهای ما <span aria-hidden="true">↖</span></Link>
                <Link to="/#contact" className="rounded-xl border border-white/25 px-5 py-3 text-sm font-bold transition-colors hover:bg-white/10">بیایید گفت‌وگو کنیم</Link>
              </div>
            </div>
          </div>
          <div className="relative mt-5 aspect-[1050/866] overflow-hidden lg:absolute lg:inset-0 lg:-z-10 lg:mt-0 lg:aspect-auto lg:[container-type:size]">
            <img src={teamHero} srcSet={`${teamHeroSmall} 800w, ${teamHero} 1600w`}
              sizes="(min-width: 1440px) 1400px, (min-width: 1024px) calc(100vw - 40px), calc(173vw - 42px)"
              alt="سه عضو تیم کدکلید در حال همکاری روی یک محصول نرم‌افزاری"
              width={1600} height={763} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-left lg:object-center" />
            <HeroTechWaves className="pointer-events-none absolute top-0 left-0 aspect-[1816/866] h-full w-auto max-w-none lg:top-1/2 lg:left-1/2 lg:aspect-auto lg:h-auto lg:w-[max(100cqw,calc(100cqh*1816/866))] lg:-translate-x-1/2 lg:-translate-y-1/2" />
          </div>
          <span className="sr-only lg:not-sr-only lg:absolute lg:bottom-6 lg:left-8 lg:text-xs lg:text-slate-400">تیم کدکلید؛ طراحی، توسعه و حل مسئله در کنار هم</span>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-16">
          <div><p className="text-sm font-bold text-brand-accent dark:text-brand-orange">نگاه ما به ساخت محصول</p><h2 id="approach-title" tabIndex={-1} className="mt-3 scroll-mt-24 text-3xl leading-relaxed font-black text-[#101828] dark:text-hero-ink sm:text-4xl">از ایده شما،<br />تا تجربه‌ای که کار می‌کند.</h2></div>
          <p className="self-center text-base leading-9 text-[#596579] dark:text-hero-muted">برای ما، ساخت نرم‌افزار با فهمیدن شروع می‌شود: چه مسئله‌ای باید حل شود و چه چیزی برای کاربر ارزش دارد؟ با ترکیب طراحی، توسعه وب، هوش مصنوعی و فناوری‌های نو، راه‌حلی متناسب با نیاز محصول می‌سازیم و آن را قدم‌به‌قدم بهتر می‌کنیم.</p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3 sm:mt-12">
          {values.map(value => <article key={value.number} className="rounded-3xl border border-[#e5e8ef] dark:border-divider bg-panel-muted p-6 sm:p-7"><span className="flex size-11 items-center justify-center rounded-xl bg-orange-100/70 dark:bg-brand-orange-tint text-lg font-bold text-brand-accent dark:text-brand-orange">{value.number}</span><h3 className="mt-5 text-lg font-bold text-[#101828] dark:text-hero-ink">{value.title}</h3><p className="mt-3 text-sm leading-7 text-[#596579] dark:text-hero-muted">{value.description}</p></article>)}
        </div>
      </section>

      <TeamSection />

      <section aria-labelledby="about-contact-title" className="mx-auto mb-10 max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-orange-200/60 dark:border-brand-orange/30 bg-orange-50/70 dark:bg-brand-orange-tint p-7 sm:p-10 md:flex-row md:items-center">
          <div><h2 id="about-contact-title" className="text-2xl font-black text-[#101828] dark:text-hero-ink">ایده بعدی را با هم بسازیم.</h2><p className="mt-3 text-sm leading-7 text-[#596579] dark:text-hero-muted">از چالش‌ها و ایده‌هایتان بگویید تا مسیر شروع را با هم پیدا کنیم.</p></div>
          <Link to="/#contact" className="shrink-0 rounded-xl bg-[#101828] px-6 py-3 text-sm font-bold text-white hover:bg-[#26364e] dark:bg-brand-orange dark:text-on-brand dark:hover:bg-orange-300">شروع گفت‌وگو <span aria-hidden="true" className="mr-3">←</span></Link>
        </div>
      </section>
    </div>
  )
}
