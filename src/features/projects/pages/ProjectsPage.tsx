import { useState } from 'react'
import { Link } from 'react-router'
import realEstateDashboard from '../../../assets/dashboard.webp'
import dashboardSmall from '../../../assets/dashboard-640.webp'
import realEstateListings from '../../../assets/real-estate-listings.webp'
import realEstateListingsSmall from '../../../assets/real-estate-listings-640.webp'
import erc3525Interface from '../../../assets/01-erc3525-solidity-interface.webp'
import erc3525InterfaceSmall from '../../../assets/01-erc3525-solidity-interface-640.webp'
import erc3525ValueTransfer from '../../../assets/02-erc3525-sft-value-transfer.webp'
import erc3525ValueTransferSmall from '../../../assets/02-erc3525-sft-value-transfer-640.webp'
import kayarOverview from '../../../assets/kayar1.webp'
import kayarOverviewSmall from '../../../assets/kayar1-640.webp'
import kayarPlanning from '../../../assets/kayar2.webp'
import kayarPlanningSmall from '../../../assets/kayar2-640.webp'
import { projects } from '../data/projects'
import ProjectSpotlight from '../components/ProjectSpotlight'

type Showcase = {
  id: string
  category: string
  title: string
  summary: string
  tags: string[]
  metrics: string[][]
  role?: string
  period?: string
  contributions?: { title: string; description: string }[]
}

const showcases: Showcase[] = [
  { id: 'finance', category: 'املاک', title: 'مدیریت سامانه املاک', summary: 'از ثبت و دسته‌بندی ملک‌ها تا مدیریت مشتریان و پیگیری معاملات؛ همه ابزارهای موردنیاز مشاوران املاک در یک سامانه یکپارچه.', tags: ['مدیریت فایل‌های ملکی', 'پیگیری مشتریان', 'مدیریت معاملات'], metrics: [['درآمد این ماه', '۳۱٬۶۶۷٬۰۰۰'], ['فاکتورهای صادرشده', '۱۲۸'], ['پرداخت‌های موفق', '۹۴٪']] },
  {
    id: 'kip-protocol',
    category: 'KIP Protocol',
    title: 'KIP Protocol',
    summary: 'همکاری در طراحی و توسعه قراردادهای هوشمند؛ از مدل‌سازی سیستم و تست تا مستندسازی و بررسی راهکارهای بهبود تجربه کاربری و کاهش هزینه گس.',
    tags: ['Solidity', 'Hardhat / Foundry', 'Account Abstraction'],
    metrics: [],
    role: 'Blockchain Engineer',
    period: '02/2024 – 06/2024',
    contributions: [
      { title: 'طراحی و مدل‌سازی سیستم', description: 'طراحی مدل‌های جامع سیستم برای قراردادهای هوشمند، با هدف ایجاد زیرساختی کارآمد و مقیاس‌پذیر.' },
      { title: 'توسعه و تست قراردادهای هوشمند', description: 'توسعه قراردادهای هوشمند با Solidity و استاندارد ERC-3525 و اجرای تست‌های واحد با Hardhat و Foundry برای بررسی صحت و قابلیت اطمینان قراردادها.' },
      { title: 'مستندسازی فنی', description: 'تهیه مستندات دقیق برای هر بخش از قراردادهای هوشمند، برای بهبود درک مشترک و همکاری اعضای تیم.' },
      { title: 'همکاری در مدیریت مخازن GitHub', description: 'مشارکت در توسعه و مدیریت مخازن GitHub و به‌کارگیری رویه‌های مناسب کنترل نسخه و مدیریت کد.' },
      { title: 'پیاده‌سازی Account Abstraction', description: 'به‌کارگیری Account Abstraction برای بهبود تجربه کاربری و امنیت.' },
      { title: 'بررسی قابلیت‌های چندتراکنشی', description: 'بررسی راهکارهای چندتراکنشی با هدف کاهش هزینه گس، ساده‌تر شدن استفاده و بهبود کارایی بلاکچین.' },
    ],
  },
  {
    id: 'kayar',
    category: 'کایار',
    title: 'کایار؛ پلتفرم ورزش و برنامه‌ریزی هوشمند',
    summary: 'پلتفرمی برای ورزش موزیکال و برنامه‌ریزی ورزشی و تغذیه با کمک هوش مصنوعی؛ با اجرای کامل فرانت‌اند و بک‌اند، طراحی مدل‌ها و پایگاه داده و طراحی رابط و تجربه کاربری واکنش‌گرا.',
    tags: ['توسعه فول‌استک', 'هوش مصنوعی', 'طراحی UI/UX و واکنش‌گرا'],
    metrics: [],
    contributions: [
      { title: 'پیاده‌سازی فول‌استک', description: 'توسعه کامل فرانت‌اند و بک‌اند پلتفرم و یکپارچه‌سازی بخش‌های مختلف برای ارائه تجربه‌ای منسجم.' },
      { title: 'یکپارچه‌سازی هوش مصنوعی', description: 'اتصال قابلیت‌های هوش مصنوعی به پلتفرم برای برنامه‌ریزی ورزشی و تغذیه.' },
      { title: 'طراحی مدل‌ها و پایگاه داده', description: 'طراحی مدل‌های داده و ساختار پایگاه داده متناسب با نیازهای پلتفرم ورزش و برنامه‌ریزی.' },
      { title: 'طراحی رابط و تجربه کاربری', description: 'طراحی UI/UX برای دسترسی ساده و روشن کاربران به امکانات ورزشی و برنامه‌های تغذیه و تمرین.' },
      { title: 'طراحی واکنش‌گرا', description: 'پیاده‌سازی رابط واکنش‌گرا برای استفاده از پلتفرم در موبایل، تبلت و دسکتاپ.' },
    ],
  },
]

const dashboardSizes = '(min-width: 1144px) 605px, (min-width: 1024px) 53vw, calc(100vw - 75px)'

function DashboardPreview({ project, spotlight = false }: { project: Showcase; spotlight?: boolean }) {
  if (project.id === 'kayar') {
    return <a href="#gallery-kayar" aria-label="مشاهده گالری پروژه کایار"><img src={kayarOverviewSmall} srcSet={`${kayarOverviewSmall} 640w, ${kayarOverview} 1280w`} sizes={dashboardSizes} alt="نمای پلتفرم ورزشی کایار" width={1280} height={1169} decoding="async" className="block h-auto w-full rounded-2xl border border-[#e5e8ef] dark:border-divider" /></a>
  }

  if (project.contributions) {
    return (
      <div className="rounded-2xl border border-[#e5e8ef] bg-[#f7f8fb] p-5 dark:border-divider dark:bg-panel-muted sm:p-6">
        <p className="text-xs font-semibold text-[#276752] dark:text-emerald-300">تجربه همکاری در توسعه بلاکچین</p>
        <h3 className="mt-2 text-xl font-black text-[#101828] dark:text-hero-ink" dir="ltr" lang="en">KIP Protocol</h3>
        <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-[#596579] dark:text-hero-muted" dir="ltr">
          <span>{project.role}</span><span>{project.period}</span>
        </div>
        <ul className="mt-5 grid gap-4">
          {project.contributions.map(contribution => <li key={contribution.title} className="border-s-2 border-brand-orange/50 ps-3"><h4 className="text-sm font-bold text-[#101828] dark:text-hero-ink">{contribution.title}</h4><p className="mt-1 text-xs leading-6 text-[#596579] dark:text-hero-muted">{contribution.description}</p></li>)}
        </ul>
      </div>
    )
  }

  if (project.id === 'finance') {
    return (
      <img
        src={dashboardSmall}
        srcSet={`${dashboardSmall} 640w, ${realEstateDashboard} 1280w`}
        sizes={spotlight ? '(min-width: 1240px) 340px, (min-width: 640px) 42vw, 85vw' : dashboardSizes}
        loading={spotlight ? 'lazy' : 'eager'}
        decoding="async"
        alt="داشبورد سامانه املاک مشاورینو؛ مدیریت فایل‌های ملکی و درخواست‌های مشتریان"
        width={1280}
        height={910}
        className="block h-auto w-full rounded-2xl border border-[#e5e8ef] dark:border-divider shadow-[0_16px_30px_#14223814]"
      />
    )
  }

  return (
    <div role="img" aria-label={`پیش‌نمایش مفهومی داشبورد ${project.title}؛ داده‌های نمایشی`} className="overflow-hidden rounded-2xl border border-[#e5e8ef] dark:border-divider bg-[#f7f8fb] dark:bg-panel-muted text-[#24344b] dark:text-hero-ink shadow-[0_16px_30px_#14223814] select-none">
      <div className="flex h-9 items-center justify-between border-b border-[#e5e8ef] dark:border-divider bg-[#e9edf3] dark:bg-panel-hover px-3" dir="ltr">
        <span className="rounded-full bg-panel/70 px-2 py-0.5 text-[9px] text-slate-500 dark:text-hero-muted">DEMO</span>
        <span className="text-[10px] text-slate-500 dark:text-hero-muted">workspace / {project.id}</span>
        <div className="flex gap-1"><span className="size-2 rounded-full bg-emerald-400" /><span className="size-2 rounded-full bg-amber-400" /><span className="size-2 rounded-full bg-rose-400" /></div>
      </div>
      <div className="flex min-h-[280px] sm:min-h-[310px]" aria-hidden="true">
        <div className="w-20 shrink-0 border-l border-[#e5e8ef] dark:border-divider bg-panel p-2.5 sm:w-24">
          <div className="mb-6 text-[12px] font-black">کد<span className="text-brand-orange">کلید</span></div>
          {['داشبورد', project.category, 'گزارش‌ها', 'اعضای تیم', 'تنظیمات'].map((label, index) => <div key={label} className={`mb-2 rounded-md px-1.5 py-2 text-[8px] sm:text-[9px] ${index === 0 ? 'bg-[#2563eb] text-white' : 'text-slate-500 dark:text-hero-muted'}`}>{label}</div>)}
        </div>
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <div className="mb-5 flex items-center justify-between"><span className="text-[11px] font-bold">سلام، روز خوبی داشته باشید</span><span className="size-5 rounded-full bg-orange-100 dark:bg-brand-orange-tint" /></div>
          <div className="grid grid-cols-3 gap-2">
            {project.metrics.map(([label, value]) => <div key={label} className="rounded-lg border border-slate-100 dark:border-divider bg-panel px-2 py-3"><div className="mb-2 text-[7px] text-slate-500 dark:text-hero-muted sm:text-[9px]">{label}</div><div className="text-[10px] font-extrabold sm:text-sm">{value}</div><div className="mt-2 text-[7px] text-emerald-600 dark:text-emerald-300">↗ نمای کلی</div></div>)}
          </div>
          <div className="mt-3 grid grid-cols-[1.3fr_1fr] gap-2">
            <div className="rounded-lg bg-panel p-3"><p className="text-[9px] font-bold">گزارش فعالیت</p><div className="mt-5 flex h-[82px] items-end justify-between gap-1.5 border-b border-slate-100 dark:border-divider">{[35, 58, 42, 72, 52, 86, 65, 95].map((height, index) => <div key={index} style={{ height: `${height}%` }} className={`flex-1 rounded-t-sm ${index === 7 ? 'bg-[#ff962f]' : 'bg-blue-100 dark:bg-blue-400/30'}`} />)}</div><div className="mt-2 flex justify-between text-[7px] text-slate-400"><span>هفته اول</span><span>هفته چهارم</span></div></div>
            <div className="rounded-lg bg-panel p-3"><p className="mb-4 text-[9px] font-bold">آخرین فعالیت‌ها</p>{[72, 48, 86].map((width, index) => <div key={width} className="mb-3"><div className="mb-1.5 flex justify-between text-[7px] text-slate-500 dark:text-hero-muted"><span>فعالیت {index + 1}</span><span>تکمیل‌شده</span></div><div className="h-1.5 rounded-full bg-slate-100 dark:bg-panel-hover"><div style={{ width: `${width}%` }} className="h-full rounded-full bg-emerald-300" /></div></div>)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectsPage() {
  const [selected, setSelected] = useState(0)
  const project = showcases[selected]

  return (
    <section aria-labelledby="projects-title" className="relative isolate min-h-[calc(100dvh-150px)] overflow-hidden px-4 pt-12 pb-16 sm:px-8 sm:pt-16 lg:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_15%,#fff0df_0%,transparent_43%),radial-gradient(ellipse_at_72%_28%,#e6f8f9_0%,transparent_44%),linear-gradient(180deg,#fdfdfd,#f7f8fa)] dark:bg-[radial-gradient(ellipse_at_30%_15%,var(--color-brand-orange-tint)_0%,transparent_43%),radial-gradient(ellipse_at_72%_28%,#12283a_0%,transparent_44%),linear-gradient(180deg,var(--color-canvas),var(--color-panel-muted))]" />
      <div className="mx-auto max-w-[1080px]">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/60 dark:border-brand-orange/30 bg-orange-50/80 dark:bg-brand-orange-tint px-3.5 py-1 text-xs font-semibold text-brand-accent dark:text-brand-orange"><span className="size-1.5 rounded-full bg-brand-orange" />دنیای محصولات کدکلید</span>
          <h1 id="projects-title" className="mt-6 text-[clamp(32px,4.2vw,56px)] leading-[1.45] font-black tracking-tight text-[#101828] dark:text-hero-ink">محصولاتی مهندسی‌شده برای<br /><span className="text-brand-accent">حرکت سریع.</span></h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#526075] dark:text-hero-muted sm:text-base">از ایده تا تجربه‌ای کاربردی؛ برای آشنایی با هر پروژه، یکی از گزینه‌های زیر را انتخاب کنید.</p>
        </div>
        <div role="tablist" aria-label="انتخاب پروژه" className="mx-auto mt-8 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-[#e7e8eb] dark:border-divider bg-panel/90 p-1.5 shadow-[0_4px_12px_#1422380a] max-[27.25rem]:grid max-[27.25rem]:w-full max-[27.25rem]:grid-cols-[auto_auto]">
          {showcases.map((entry, index) => (
            <button key={entry.id} type="button" role="tab" id={`tab-${entry.id}`} aria-controls={`panel-${entry.id}`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => {
                let next = selected
                if (event.key === 'ArrowLeft') next = (selected + 1) % showcases.length
                else if (event.key === 'ArrowRight') next = (selected - 1 + showcases.length) % showcases.length
                else if (event.key === 'Home') next = 0
                else if (event.key === 'End') next = showcases.length - 1
                else return
                event.preventDefault()
                setSelected(next)
                document.getElementById(`tab-${showcases[next].id}`)?.focus()
              }}
              className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c65b00] dark:focus-visible:outline-brand-orange motion-reduce:transition-none max-[27.25rem]:last:col-span-2 max-[27.25rem]:last:justify-self-center sm:px-4 sm:text-sm ${selected === index ? 'bg-[#ff8a0a] text-on-brand shadow-[0_3px_8px_#ff8a0a30]' : 'text-[#344054] dark:text-hero-ink hover:bg-orange-50 dark:hover:bg-brand-orange-tint'}`}>
              <bdi lang={entry.id === 'kip-protocol' ? 'en' : undefined}>{entry.category}</bdi><span className={`rounded px-1 py-0.5 text-[9px] font-normal ${selected === index ? 'bg-white/20' : 'bg-slate-100 dark:bg-panel-hover text-slate-500 dark:text-hero-muted'}`}>{entry.contributions ? 'سابقه همکاری' : 'طرح اولیه'}</span>
            </button>
          ))}
        </div>
        {showcases.filter(entry => entry !== project).map(entry => (
          <div key={entry.id} role="tabpanel" id={`panel-${entry.id}`} aria-labelledby={`tab-${entry.id}`} hidden />
        ))}
        <div key={project.id} role="tabpanel" id={`panel-${project.id}`} aria-labelledby={`tab-${project.id}`} tabIndex={0} className="mt-10 grid items-center gap-7 rounded-[26px] border border-[#e4e7ec] dark:border-divider bg-panel/95 p-5 shadow-[0_24px_48px_-16px_#17223835] focus-visible:outline-2 focus-visible:outline-brand-orange sm:p-7 lg:mt-12 lg:grid-cols-[0.85fr_1.35fr] lg:gap-10 lg:p-8">
          <div className="px-1 text-right sm:px-2">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#276752] dark:text-emerald-300"><span className="size-1.5 rounded-full bg-[#39b788]" />{project.contributions ? 'سابقه همکاری' : project.id === 'finance' ? 'معرفی سامانه املاک' : 'پیش‌نمایش مفهومی'}</p>
            <h2 lang={project.id === 'kip-protocol' ? 'en' : undefined} className="mt-3 text-2xl leading-relaxed font-black text-[#101828] dark:text-hero-ink sm:text-[30px]">{project.title}</h2>
            {project.role && <p className="mt-2 text-sm font-semibold text-[#596579] dark:text-hero-muted"><bdi>{project.role}</bdi><span className="mt-1 block text-xs font-normal" dir="ltr">{project.period}</span></p>}
            <p className="mt-2 text-sm leading-6 text-[#596579] dark:text-hero-muted">{project.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{project.tags.map((tag, index) => <li key={tag} className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${['bg-[#e3f5ef] dark:bg-emerald-400/15 text-[#32735e] dark:text-emerald-300', 'bg-[#e8f3ff] dark:bg-blue-400/15 text-[#36648d] dark:text-blue-300', 'bg-[#fff0df] dark:bg-brand-orange-tint text-[#9a601e] dark:text-brand-orange'][index]}`}>{tag}</li>)}</ul>
            <Link to="/#contact" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-[#ff8a0a] px-5 py-2.5 text-sm font-bold text-on-brand hover:bg-[#e77600]">گفت‌وگو درباره پروژه مشابه <span aria-hidden="true">↖</span></Link>
          </div>
          <div className="min-w-0"><DashboardPreview project={project} /></div>
        </div>
        <p className="mt-5 text-center text-xs leading-6 text-[#526581] dark:text-hero-muted">{project.id === 'kayar' ? 'طراحی و توسعه کامل پلتفرم کایار؛ ورزش و برنامه‌ریزی ورزشی و تغذیه با هوش مصنوعی.' : project.contributions ? 'شرح نقش و مشارکت در پروژه KIP Protocol، از فوریه تا ژوئن ۲۰۲۴.' : 'طرح‌های مفهومی با داده‌های نمایشی؛ نسخه‌های نهایی پروژه‌ها به‌زودی اضافه می‌شوند.'}</p>
      </div>
      <div className="mx-auto mt-20 grid max-w-[1240px] gap-20 border-t border-[#e4e7ec] dark:border-divider pt-16">
        {showcases.map(entry => <ProjectSpotlight key={entry.id} project={entry} preview={entry.contributions ? undefined : <DashboardPreview project={entry} spotlight />} galleryImages={entry.id === 'finance' ? [{ src: realEstateListings, preview: realEstateListingsSmall, alt: 'لیست فایل‌های ملکی در سامانه املاک مشاورینو', caption: 'لیست فایل‌های ملکی', width: 1280, height: 940 }] : entry.id === 'kip-protocol' ? [
          { src: erc3525Interface, preview: erc3525InterfaceSmall, alt: 'رابط Solidity استاندارد ERC-3525 و ساختار توکن نیمه‌مثلی شامل شناسه، اسلات و مقدار', caption: 'ERC-3525؛ ساختار توکن نیمه‌مثلی و رابط Solidity', width: 1280, height: 800 },
          { src: erc3525ValueTransfer, preview: erc3525ValueTransferSmall, alt: 'نمونه انتقال ۲۵ واحد مقدار بین دو توکن ERC-3525 در یک اسلات مشترک', caption: 'ERC-3525؛ انتقال مقدار بین توکن‌های یک اسلات', width: 1280, height: 800 },
        ] : entry.id === 'kayar' ? [
          { src: kayarOverview, preview: kayarOverviewSmall, alt: 'نمای اول رابط کاربری پلتفرم ورزشی کایار', caption: 'کایار؛ نمای اول پلتفرم', width: 1280, height: 1169 },
          { src: kayarPlanning, preview: kayarPlanningSmall, alt: 'نمای دوم رابط کاربری پلتفرم ورزش و برنامه‌ریزی کایار', caption: 'کایار؛ نمای دوم پلتفرم', width: 1280, height: 1516 },
        ] : undefined} />)}
      </div>
      {projects.length > 0 && (
        <section aria-labelledby="case-studies-title" className="mx-auto mt-16 max-w-[1080px]">
          <h2 id="case-studies-title" className="text-2xl font-black text-hero-ink">جزئیات پروژه‌ها</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {projects.map(entry => (
              <li key={entry.slug} className="rounded-2xl border border-[#e4e7ec] bg-panel p-5 dark:border-divider">
                <h3 className="font-bold"><Link to={`/projects/${entry.slug}`} className="text-brand-accent underline underline-offset-4">{entry.title}</Link></h3>
                <p className="mt-2 text-sm leading-7 text-hero-muted">{entry.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  )
}
