import type { ServiceContent } from "../data/serviceContent";


export default function WebDevelopmentQuestions({ content }: { content: ServiceContent }) {

  return (
    <section aria-labelledby="web-questions-title" dir="rtl" className="bg-panel px-6 py-12 text-hero-ink sm:px-9 sm:py-16">
      <div className="text-center">
        <p className="text-xs font-bold text-[#b65300] dark:text-brand-orange">{content.faqEyebrow}</p>
        <h3 id="web-questions-title" className="mt-4 text-3xl leading-relaxed font-black sm:text-4xl">{content.faqTitle}</h3>
        <div aria-hidden="true" className="mx-auto mt-5 h-1 w-18 rounded-full bg-[#ff8000]" />
      </div>

      <div className="mx-auto mt-10 grid max-w-3xl gap-3 sm:mt-12">
        {content.questions.map(({ question, answer }) => (
          <details key={question} open className="group rounded-xl border border-slate-200 bg-panel px-5 shadow-sm dark:border-divider">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 rounded-lg py-5 text-sm leading-7 font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange sm:text-base [&::-webkit-details-marker]:hidden">
              <span>{question}</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 text-[#ff8000] group-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="border-t border-slate-100 py-4 text-sm leading-8 text-hero-muted dark:border-divider">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
