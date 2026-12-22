import { useContext, useEffect, useState } from "react";
import { MotionPaused } from "../../../app/layout/MotionPreference";
import { Link } from "react-router";
import { developers } from "../../about/data/team";
import HeroCodeEditor from "./HeroCodeEditor";

const iconPaths = {
  arrow: "M20 12H4m7 7-7-7 7-7",
  rocket:
    "M13 16l-5 1 1-5m4 4c4-2 7-6 8-13-7 1-11 4-13 8m5 5 1 5 4-4v-5M8 11l-5 1 4-5h5m3 2 2 2M6 16c-2 0-3 2-3 5 3 0 5-1 5-3",
  trend: "m3 17 6-6 4 4 8-8m-6 0h6v6",
  user: "M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  check: "m5 12 4 4L19 6",
};

const actionClass =
  "inline-flex min-h-[3.125rem] items-center justify-center gap-[0.4rem] rounded-[0.9rem] border px-[0.7rem] py-[0.55rem] text-base font-bold whitespace-nowrap focus-visible:outline-hero-ink! min-[26rem]:px-[1.15rem] lg:min-h-[clamp(3.5rem,3.45vw,4.125rem)] lg:gap-[0.55rem] lg:rounded-[1.2rem] lg:px-[clamp(0.9rem,1.6vw,2rem)] lg:text-[length:clamp(1.1875rem,1.1vw,1.375rem)]";

const cardClass =
  "absolute rounded-[2.65cqw] border border-[#fff9] dark:border-divider bg-panel leading-tight shadow-[0_1.6cqw_3.5cqw_#09152d16]";

const trendTileClass =
  "grid aspect-square flex-none place-items-center rounded-[1.15cqw] bg-brand-orange-tint text-brand-orange";

const chartBarClass = "flex-1 rounded-[1cqw]";

const statClass =
  "flex flex-row-reverse items-baseline justify-end gap-2 whitespace-nowrap pe-[clamp(1rem,4vw,4.5rem)] min-[90rem]:min-w-[12.75rem]";
const statLabelClass =
  "text-[length:clamp(0.94rem,2.3vw,1.25rem)] leading-[1.3] text-hero-muted";
const statValueClass =
  "text-right font-system text-[length:clamp(1.5rem,4vw,2rem)] leading-[1.15] font-extrabold";
const trustTagClass =
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1";

function HeroIcon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg
      aria-hidden="true"
      className={`size-[1.2em] flex-none ${name === "check" ? "motion-safe:animate-check-blink" : ""}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function HeroArtwork() {
  const paused = useContext(MotionPaused);
  const [developerIndex, setDeveloperIndex] = useState(0);

  useEffect(() => {
    if (paused) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const update = () => {
      window.clearInterval(timer);
      if (!motion.matches) {
        timer = window.setInterval(() => {
          setDeveloperIndex((index) => (index + 1) % developers.length);
        }, 3500);
      }
    };
    update();
    motion.addEventListener("change", update);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", update);
    };
  }, [paused]);

  const developer = developers[developerIndex];

  return (
    <div
      className="@container relative aspect-19/16 w-full max-w-xl justify-self-center lg:max-w-[47.5rem] lg:justify-self-end"
      aria-hidden="true"
      dir="ltr"
    >
      <div className="absolute inset-[5%_1.7%_35%_14%] rotate-[2.7deg] overflow-hidden rounded-[2.6cqw] border border-[#e9ecf2] dark:border-divider bg-[linear-gradient(170deg,#f3f5fb,#f8f9fb_90%)] dark:bg-[linear-gradient(170deg,#202c41,#111a2a_90%)] shadow-[0_2cqw_6cqw_#09152d16]">
        <div className="flex justify-end gap-[1cqw] border-b border-[#e9ecf2] dark:border-divider px-[2.3cqw] pt-[2cqw] pb-[1.5cqw] *:aspect-square *:w-[1.8cqw] *:rounded-full">
          <span className="bg-[#ff303a]" />
          <span className="bg-[#f2c900]" />
          <span className="bg-[#13cf31]" />
        </div>
        <HeroCodeEditor />
      </div>

      <div
        className={`${cardClass} top-0 left-[13.5%] flex items-center gap-[1.5cqw] px-[1.8cqw] py-[1.4cqw] text-[1.75cqw] motion-safe:animate-hero-float`}
        dir="rtl"
      >
        <div>
          <p className="font-bold text-hero-muted">عملکرد بی‌نظیر</p>
          <strong
            className="mt-[0.45cqw] block font-system text-sm leading-none font-semibold"
            dir="ltr"
          >
            99.9%
          </strong>
        </div>
        <span className={`${trendTileClass} w-[5.55cqw] text-[3.5cqw]`}>
          <HeroIcon name="trend" />
        </span>
      </div>

      <div
        className={`${cardClass} bottom-[17%] left-0 w-[37%] p-[2.5cqw] text-[2.1cqw]`}
        dir="rtl"
      >
        <div className="flex items-center justify-center gap-[2.2cqw]">
          <img
            key={developer.name}
            src={developer.image}
            alt=""
            width={developer.width}
            height={developer.height}
            decoding="async"
            className="aspect-square w-[7.75cqw] flex-none rounded-full object-cover transition-opacity duration-500"
          />
          <div>
            <strong className="block text-[18px] font-extrabold">
              {developer.name}
            </strong>
            <p className="mt-[1cqw] font-bold text-hero-muted">
              {developer.role}
            </p>
          </div>
        </div>
        <p className="mt-[2.5cqw] rounded-[1.95cqw] bg-brand-orange-tint p-[1.2cqw] text-center text-[2.65cqw] font-bold text-brand-accent">
          همکاری با ما
        </p>
      </div>

      <div
        className={`${cardClass} top-[57%] right-[1%] flex items-center gap-[1.5cqw] px-[1.85cqw] py-[1.7cqw] text-[1.65cqw]`}
        dir="rtl"
      >
        <div>
          <strong className="block font-extrabold">
            توسعه با موفقیت انجام شد
          </strong>
          <p
            className="mt-[0.6cqw] font-system text-[1.95cqw] font-bold text-hero-muted"
            dir="ltr"
          >
            2.4s • 245.1 KB
          </p>
        </div>
        <span className="grid aspect-square w-[5cqw] flex-none place-items-center rounded-full border-[length:0.75cqw] border-[#cef3df] dark:border-divider bg-[#22b970] text-[2.5cqw] text-white">
          <HeroIcon name="check" />
        </span>
      </div>

      <div
        className={`${cardClass} bottom-0 left-[40%] w-[38.5%] px-[2.75cqw] py-[1.6cqw] text-center transition-transform duration-300 hover:translate-x-2 motion-reduce:transition-none`}
        dir="rtl"
      >
        <div className="flex items-center gap-[1.5cqw]">
          <strong className="block flex-1 text-[2.65cqw] font-bold">
            رشد چشمگیر
          </strong>
          <span className={`${trendTileClass} w-[4.3cqw] text-[2.6cqw]`}>
            <HeroIcon name="trend" />
          </span>
        </div>
        <div
          className="mx-[0.7cqw] mt-[2cqw] mb-[1.25cqw] flex h-[8.5cqw] items-end gap-[0.7cqw]"
          dir="ltr"
        >
          <span className={`${chartBarClass} h-[40%] bg-brand-orange-bar`} />
          <span className={`${chartBarClass} h-[68%] bg-brand-orange-bar`} />
          <span className={`${chartBarClass} h-full bg-brand-orange`} />
          <span className={`${chartBarClass} h-[76%] bg-brand-orange-bar`} />
          <span className={`${chartBarClass} h-[56%] bg-brand-orange-bar`} />
        </div>
        <strong
          className="block font-system text-[3.2cqw] font-extrabold"
          dir="ltr"
        >
          +24%
        </strong>
        <p className="text-[1.85cqw] font-bold text-hero-muted">
          نرخ رشد ماهانه
        </p>
      </div>
    </div>
  );
}

export default function HomeHero() {
  return (
    <section
      className="bg-canvas bg-[radial-gradient(ellipse_at_50%_80%,var(--color-brand-orange-tint),transparent_59%)] text-hero-ink lg:bg-[radial-gradient(ellipse_38%_69%_at_27%_49%,var(--color-brand-orange-tint),transparent)]"
      aria-labelledby="hero-title"
    >
      <div className="mx-auto grid w-[min(100%-2.5rem,90rem)] items-center gap-8 pt-8 pb-6 lg:w-[min(100%-5rem,90rem)] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] lg:gap-[clamp(2.5rem,6vw,8rem)] lg:pb-14 min-[90rem]:ps-8">
        <div className="w-full max-w-[37.5rem] justify-self-center lg:justify-self-start">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-orange-tint px-[0.85rem] py-[0.45rem] text-[length:clamp(0.81rem,2.7vw,1.0625rem)] font-bold text-brand-accent after:aspect-square after:w-2.5 after:flex-none after:rounded-full after:bg-brand-orange lg:mb-[1.125rem] lg:px-[1.2rem]">
            راهکارهای نوین برای رشد کسب‌وکار شما
          </p>
          <h1
            id="hero-title"
            className="mb-4 text-[length:clamp(2.5rem,10vw,4rem)] leading-[1.2] font-extrabold tracking-tight lg:mb-[1.55rem] lg:text-[length:clamp(3.5rem,4.2vw,5rem)]"
          >
            <span className="block">کسب‌وکار با شما، </span>
            <span className="flex min-h-[1.28em] items-baseline gap-[0.15em]">
              <span
                aria-hidden="true"
                className="font-[family-name:monospace] text-[0.9em] text-brand-orange"
              >
                {"{"}
              </span>
              فناوری با ما
              <span
                aria-hidden="true"
                className="font-[family-name:monospace] text-[0.9em] text-brand-orange"
              >
                {"}"}
              </span>
            </span>
          </h1>
          <p className="mb-[1.35rem] text-[length:clamp(1rem,2.5vw,1.25rem)] leading-[1.65] text-hero-muted max-[22rem]:min-h-[5lh] min-[22rem]:max-[27rem]:min-h-[4lh] lg:mb-7 lg:text-[length:clamp(1.125rem,1.25vw,1.4375rem)] lg:leading-[1.45]">
            از طراحی و توسعه وب و اپلیکیشن تا هوش مصنوعی و بلاکچین، پروژه شما را با برنامه‌ریزی مشخص، شفافیت در هزینه و پشتیبانی مستمر پیش می‌بریم.
          </p>
          <div className="flex flex-wrap gap-2.5 [@media(width<=22rem)]:grid lg:gap-[clamp(0.7rem,1.25vw,1.5rem)]">
            <a
              className={`${actionClass} border-transparent bg-brand-orange text-on-brand shadow-[0_10px_28px_#ff9a3c70] hover:shadow-[0_14px_36px_#ff9a3c85]`}
              href="#contact"
            >
              <HeroIcon name="rocket" />
              مشاوره رایگان
              <HeroIcon name="arrow" />
            </a>
            <Link
              className={`${actionClass} border-[#d9dde3] dark:border-divider bg-[#fff8] dark:bg-panel/60 hover:bg-[#f1f3f6] dark:hover:bg-panel-hover`}
              to="/projects"
            >
              مشاهده نمونه‌کارها
              <HeroIcon name="arrow" />
            </Link>
          </div>
          <dl className="mt-6 flex items-center lg:mt-[2.3rem]">
            <div className={`${statClass} relative`}>
              <dt className={statLabelClass}>دوره</dt>
              <dd className={statValueClass} dir="ltr">
                <a
                  href="#courses"
                  aria-label="مشاهده ۲ دوره آموزشی"
                  className="rounded-sm after:absolute after:inset-0 hover:underline focus-visible:outline-hero-ink!"
                >
                  2
                </a>
              </dd>
            </div>
            <div
              className={`${statClass} border-s border-[#bfc7d2] dark:border-divider ps-[clamp(1rem,4vw,4.5rem)]`}
            >
              <dt className={statLabelClass}>دانشجو دوره</dt>
              <dd className={statValueClass} dir="ltr">
                <a
                  href="https://maktabkhooneh.org/teacher/code-kilid/"
                  className="rounded-sm hover:underline focus-visible:outline-hero-ink!"
                >
                  +700
                </a>
              </dd>
            </div>
          </dl>
          <ul className="mt-5 flex flex-wrap gap-2 text-xs leading-6 font-semibold sm:mt-6 sm:text-sm">
            <li className={`${trustTagClass} border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300`}>
              <span aria-hidden="true">✓</span>
              برآورد اولیه هزینه و زمان
            </li>
            <li className={`${trustTagClass} border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300`}>
              <span aria-hidden="true">✓</span>
              قرارداد شفاف و مرحله‌ای
            </li>
            <li className={`${trustTagClass} border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-400/25 dark:bg-violet-400/10 dark:text-violet-300`}>
              <span aria-hidden="true">✓</span>
              پشتیبانی پس از تحویل
            </li>
          </ul>
        </div>
        <HeroArtwork />
      </div>
    </section>
  );
}
