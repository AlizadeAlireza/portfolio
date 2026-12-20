import type { ServiceContent } from "../data/serviceContent";
import { useId } from "react";
import { Link } from "react-router";
import "./web-build-process.css";


const progressPath = "M-40 170 C100 170 130 300 300 300 S480 170 600 170 S780 300 900 300 S1080 170 1240 170";


export default function WebBuildProcess({ content }: { content: ServiceContent }) {
  const gradientId = useId();


  return (
    <section aria-labelledby="web-build-title" className="web-build bg-panel py-12 text-hero-ink sm:py-16" dir="rtl">
      <div className="px-6 text-center sm:px-9">
        <h3 id="web-build-title" className="text-3xl font-black sm:text-4xl">{content.processTitle}</h3>
        <div aria-hidden="true" className="mx-auto mt-4 h-1 w-20 rounded-full bg-linear-to-r from-[#ff8000] to-[#5840f5]" />
      </div>

      <div className="web-build__journey">
        <svg aria-hidden="true" className="web-build__wave" viewBox="0 0 1200 500" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ff8000" />
              <stop offset="1" stopColor="#5840f5" />
            </linearGradient>
          </defs>
          <path className="web-build__wave-edge" d="M-40 100 C100 100 130 230 300 230 S480 100 600 100 S780 230 900 230 S1080 100 1240 100 L1240 285 C1080 285 1070 415 900 415 S720 285 600 285 S470 415 300 415 S100 285-40 285Z" />
          <path className="web-build__wave-fill" d="M-40 120 C100 120 130 250 300 250 S480 120 600 120 S780 250 900 250 S1080 120 1240 120 L1240 285 C1080 285 1070 415 900 415 S720 285 600 285 S470 415 300 415 S100 285-40 285Z" />
          <path d={progressPath} className="web-build__track" strokeWidth="3" strokeDasharray="10 12" strokeLinecap="round" />
          <path d={progressPath} className="web-build__progress" stroke={`url(#${gradientId})`} strokeWidth="3" strokeLinecap="round" pathLength="1" />
        </svg>

        <ol className="web-build__steps">
          {content.steps.map((step, index) => (
            <li key={step.number} className={`web-build__step ${index % 2 === 0 ? "web-build__step--orange" : "web-build__step--purple"}`}>
              <div className="web-build__marker">
                <p className="web-build__step-label">مرحله {step.number}</p>
                <span className="web-build__number">{step.number}</span>
              </div>
              <div className="web-build__card">
                <h4 className="text-lg leading-relaxed font-bold">{step.title}</h4>
                <p className="mt-3 text-sm leading-7 text-hero-muted">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-10 px-6 text-center">
        <Link to="/#contact" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#10182e] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#263451] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange dark:bg-brand-orange dark:text-on-brand dark:hover:bg-[#ffb16b]">
          {content.processCta}
          <span aria-hidden="true" className="text-xl">←</span>
        </Link>
      </div>
    </section>
  );
}
