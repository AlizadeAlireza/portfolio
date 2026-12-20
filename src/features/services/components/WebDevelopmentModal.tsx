import { getServiceContent, serviceContents, type ServiceContent } from "../data/serviceContent";
import { useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import MotionToggle from "../../../components/MotionToggle";
import WebBuildProcess from "./WebBuildProcess";
import WebDevelopmentQuestions from "./WebDevelopmentQuestions";

const badges = [
  {
    label: "عملکرد",
    value: "امتیاز +A در شاخص‌های حیاتی وب",
    color:
      "bg-emerald-100 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-300",
    path: "M20 14a8 8 0 1 0-16 0v5h16v-5ZM12 14l5-7",
    position: "left-0 top-2",
  },
  {
    label: "زیرساخت",
    value: "زیرساخت ابری",
    color:
      "bg-orange-100 text-orange-500 dark:bg-orange-400/15 dark:text-orange-300",
    path: "M7 18a5 5 0 0 1-1-10 6 6 0 0 1 11-1 5.5 5.5 0 0 1 0 11H7Z",
    position: "right-0 top-9",
  },
  {
    label: "فناوری",
    value: "React / Next.js",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-400/15 dark:text-blue-300",
    path: "m8 7-5 5 5 5m8-10 5 5-5 5",
    position: "bottom-9 left-0",
  },
  {
    label: "امنیت",
    value: "مطابق با استاندارد OWASP",
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-400/15 dark:text-purple-300",
    path: "M7 11h10v10H7V11Zm2 0V7a3 3 0 0 1 6 0v4m-3 4v2",
    position: "bottom-0 right-0",
  },
];


function DevelopmentArtwork({ content }: { content: ServiceContent }) {
  const artworkBadges = badges.map((badge, index) => ({ ...badge, ...content.badges[index] }));
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[310px] w-full max-w-[520px] min-[1400px]:h-[380px]"
    >
      <div className="absolute inset-x-[12%] top-[25%] rotate-3 rounded-2xl bg-panel p-5 shadow-[0_12px_60px_#ff800012] ring-1 ring-orange-100/50 dark:ring-divider">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-red-400" />
            <span className="size-2 rounded-full bg-amber-400" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[9px] font-bold text-brand-accent dark:text-brand-orange">
            {content.artwork.title}
          </span>
        </div>
        <div className="mb-4 flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-lg bg-orange-100 text-xl text-orange-500 dark:bg-orange-400/15">
            ◇
          </span>
          <div>
            <p className="text-[9px] font-bold text-hero-muted">{content.artwork.label}</p>
            <p className="text-xs font-extrabold">{content.artwork.value}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["orange", "slate"].map((color) => (
            <div
              key={color}
              className={`rounded-lg border p-2.5 ${color === "orange" ? "border-orange-100 bg-orange-50 dark:border-orange-400/20 dark:bg-orange-400/10" : "border-slate-100 bg-slate-50 dark:border-divider dark:bg-panel-muted"}`}
            >
              <div
                className={`mb-5 h-1.5 w-2/3 rounded-full ${color === "orange" ? "bg-orange-200" : "bg-slate-300"}`}
              />
              <div
                className={`h-1.5 rounded-full ${color === "orange" ? "bg-orange-200/60" : "bg-slate-200"}`}
              />
              <div
                className={`mt-1 h-1.5 w-4/5 rounded-full ${color === "orange" ? "bg-orange-200/60" : "bg-slate-200"}`}
              />
            </div>
          ))}
          <div className="rounded-md bg-orange-100 py-1.5 text-center text-[10px] font-bold text-[#b65300] dark:bg-orange-400/15 dark:text-brand-orange">
            {content.artwork.footer}
          </div>
          <div className="rounded-md bg-slate-100 dark:bg-panel-muted" />
        </div>
      </div>
      {artworkBadges.map((badge, index) => (
        <div
          key={badge.label}
          style={{ animationDelay: `${index * -0.8}s` }}
          className={`web-service-card absolute ${badge.position} flex items-center gap-2 rounded-xl bg-panel p-2.5 shadow-[0_12px_20px_#09152d15] min-[1400px]:p-3.5`}
        >
          <span
            className={`grid size-8 shrink-0 place-items-center rounded-lg ${badge.color}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
            >
              <path d={badge.path} />
            </svg>
          </span>
          <div>
            <p className="text-[8px] font-bold tracking-wide text-hero-muted uppercase">
              {badge.label}
            </p>
            <p className="text-[10px] font-extrabold min-[1400px]:text-xs">
              <bdi>{badge.value}</bdi>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WebDevelopmentModal({ motionPaused, onMotionToggle }: { motionPaused: boolean; onMotionToggle: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const service = new URLSearchParams(location.search).get("service");
  const selectedContent = getServiceContent(service);
  const isOpen = Boolean(selectedContent);
  const content = selectedContent ?? serviceContents["web-development"];
  const serviceTitle = content.title;

  useEffect(() => {
    if (isOpen) dialogRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [service, isOpen]);

  const dismiss = () => {
    const search = new URLSearchParams(location.search);
    search.delete("service");
    navigate(
      {
        pathname: location.pathname,
        search: search.toString() ? `?${search}` : "",
        hash: location.hash,
      },
      { replace: true, preventScrollReset: true },
    );
  };

  useEffect(() => {
    if (!isOpen) return;
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    dialog
      ?.querySelector<HTMLButtonElement>("[data-close-web-development]")
      ?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected && previousFocus !== document.body && previousFocus.getClientRects().length)
        previousFocus.focus({ preventScroll: true });
      else {
        const serviceTrigger = document.getElementById("services-trigger");
        const fallback = serviceTrigger?.getClientRects().length ? serviceTrigger : document.getElementById("mobile-menu-trigger");
        fallback?.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="web-development-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          dismiss();
      }}
      className="web-service-drawer fixed inset-y-0 right-auto left-0 m-0 h-dvh max-h-dvh w-full max-w-none overflow-y-auto overscroll-contain rounded-r-3xl border-0 border-r border-black/5 bg-[#f9f8f6] p-0 font-sans text-hero-ink shadow-[20px_0_100px_#0004] backdrop:bg-slate-950/50 backdrop:backdrop-blur-sm lg:w-[calc(100vw*2/3)] dark:border-divider dark:bg-canvas"
      dir="rtl"
      lang="fa"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-[#f9f8f6]/95 px-6 py-5 backdrop-blur-sm sm:px-9 dark:bg-canvas/95">
        <nav
          aria-label="مسیر صفحه"
          className="flex items-center gap-2 text-xs text-hero-muted"
        >
          <button
            type="button"
            onClick={dismiss}
            className="cursor-pointer text-[#b65300] hover:underline dark:text-brand-orange"
          >
            خانه
          </button>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{serviceTitle}</span>
        </nav>
        <div className="flex items-center gap-2">
        <MotionToggle paused={motionPaused} onToggle={onMotionToggle} />
        <button
          type="button"
          onClick={dismiss}
          data-close-web-development
          aria-label={`بستن پنجره ${serviceTitle}`}
          className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-panel text-hero-muted hover:text-hero-ink focus-visible:outline-2 focus-visible:outline-brand-orange"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="size-5"
          >
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
        </div>
      </div>
      <section className="grid items-start gap-8 px-6 py-9 sm:px-9 sm:py-12 xl:grid-cols-[1.1fr_1fr] xl:gap-6 min-[1600px]:px-12">
        <div>
          <p className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#b65300] dark:border-orange-400/30 dark:bg-orange-400/10 dark:text-brand-orange">
            {content.eyebrow}
          </p>
          <h2
            id="web-development-title"
            className="mt-6 text-[clamp(2rem,2.7vw,3.8rem)] leading-[1.5] font-black"
          >
            {content.headingLines.map((line, index) => (
              <span key={line} className={index === 0 ? "block" : "block text-brand-accent"}>{line}</span>
            ))}
          </h2>
          <p className="mt-6 text-sm leading-[1.8] text-hero-muted min-[1600px]:text-base">
            {content.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/#contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#ff8000] px-5 py-3 text-xs font-bold text-[#261709] hover:bg-[#ef7700]"
            >
              {content.cta}{" "}
              <span aria-hidden="true" className="text-lg">
                ←
              </span>
            </Link>
            <Link
              to="/#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-panel px-5 py-3 text-xs font-bold shadow-sm hover:border-brand-orange dark:border-divider"
            >
              رزرو جلسه مشاوره
            </Link>
          </div>
        </div>
        <DevelopmentArtwork content={content} />
      </section>
      <WebBuildProcess content={content} />
      <WebDevelopmentQuestions key={service} content={content} />
    </dialog>
  );
}
