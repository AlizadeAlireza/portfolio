import { useEffect, useRef, useState, type FormEvent } from 'react'

const services = [
  { title: 'توسعه وب', description: 'وب‌سایت، فروشگاه و وب‌اپلیکیشن', icon: '⌘' },
  { title: 'طراحی رابط و تجربه کاربری', description: 'طراحی محصولی ساده و کاربردی', icon: '✳' },
  { title: 'یکپارچه‌سازی هوش مصنوعی', description: 'راهکارهای هوشمند برای کسب‌وکار', icon: '✧' },
  { title: 'وب ۳ و بلاکچین', description: 'قرارداد هوشمند و محصولات غیرمتمرکز', icon: '◇' },
]
const steps = ['انتخاب خدمت', 'جزئیات پروژه', 'اطلاعات تماس']
const contactEmail = 'codekilidofficial@gmail.com'
const fieldClass = 'mt-2 block w-full rounded-xl border border-[#7c8798] dark:border-[#718099] bg-panel-muted px-4 py-3 text-base text-hero-ink outline-none transition-colors focus:border-[#a85015] dark:focus:border-brand-orange focus:ring-2 focus:ring-[#a85015]/15 dark:focus:ring-brand-orange/25'
const primaryClass = 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-xl bg-brand-orange px-6 py-3 text-sm font-bold text-on-brand transition-colors hover:bg-brand-orange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange'

export default function ContactSection() {
  const [step, setStep] = useState(0)
  const [service, setService] = useState('')
  const [customService, setCustomService] = useState('')
  const [description, setDescription] = useState('')
  const [timeline, setTimeline] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [website, setWebsite] = useState('')
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const sendingRef = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const successHeading = useRef<HTMLHeadingElement>(null)
  const previousStep = useRef(step)
  const selectedService = service === 'custom' ? customService.trim() : service

  useEffect(() => {
    if (previousStep.current !== step) headingRef.current?.focus()
    previousStep.current = step
  }, [step])

  useEffect(() => {
    if (status === 'sent') successHeading.current?.focus()
  }, [status])

  useEffect(() => {
    if (copyStatus === 'idle') return
    const timer = window.setTimeout(() => setCopyStatus('idle'), 3000)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sendingRef.current || status === 'sent') return
    if (step < 2) {
      setStep(step + 1)
      return
    }
    sendingRef.current = true
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service: selectedService, description, timeline, name, email, company, website }),
        signal: AbortSignal.timeout(35000),
      })
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error('Submission failed')
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      sendingRef.current = false
    }
  }

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="scroll-mt-24 border-t border-[#eee8e0] dark:border-divider bg-[#faf7f2] dark:bg-panel-muted py-14 text-hero-ink sm:py-20" dir="rtl">
      <div className="mx-auto grid w-[min(100%-2.5rem,68rem)] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div className="lg:pt-5">
          <p className="mb-3 text-sm font-bold text-[#a85015] dark:text-brand-orange">تماس با ما</p>
          <h2 id="contact-title" className="max-w-sm text-3xl leading-snug font-extrabold sm:text-4xl">قدم اول برای ساختن<br />ایده بعدی شما.</h2>
          <p className="mt-5 max-w-sm text-base leading-8 text-hero-muted">از چیزی که در ذهن دارید بگویید. با چند سؤال کوتاه، بهتر می‌فهمیم چطور می‌توانیم کنارتان باشیم.</p>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#eadfce] dark:border-divider bg-panel/60 p-5">
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#fff0df] dark:bg-brand-orange-tint text-xl text-[#a85015] dark:text-brand-orange">↗</span>
            <div className="min-w-0">
              <p className="text-sm font-bold">ترجیح می‌دهید مستقیم بنویسید؟</p>
              <div dir="ltr" className="mt-2 flex items-center gap-2">
                <a href={`mailto:${contactEmail}`} className="min-w-0 break-all text-sm text-hero-muted underline decoration-[#cbbba8] dark:decoration-hero-muted underline-offset-4 hover:text-[#a85015] dark:hover:text-brand-orange">{contactEmail}</a>
                <button type="button" onClick={copyEmail} aria-label="کپی آدرس ایمیل" title={copyStatus === 'copied' ? 'کپی شد' : 'کپی آدرس ایمیل'} className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-hero-muted transition-colors hover:bg-brand-orange-tint hover:text-hero-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange">
                  <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {copyStatus === 'copied' ? <path d="m5 12 4 4L19 6" /> : <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>}
                  </svg>
                </button>
              </div>
              <p role="status" className="text-xs leading-6 text-hero-muted">{copyStatus === 'copied' ? 'آدرس ایمیل کپی شد.' : copyStatus === 'error' ? 'کپی انجام نشد؛ لطفاً آدرس ایمیل را انتخاب و کپی کنید.' : ''}</p>
            </div>
          </div>
        </div>

        <div className="min-w-0 rounded-3xl border border-[#e7e4df] dark:border-divider bg-panel p-5 shadow-[0_12px_40px_#09152d06] sm:p-8">
          <ol aria-label="مراحل درخواست" className="mb-8 grid grid-cols-3 gap-2 border-b border-[#e7eaf0] dark:border-divider pb-6">
            {steps.map((label, index) => (
              <li key={label} aria-current={index === step ? 'step' : undefined} className={`flex flex-col items-center gap-2 text-center text-xs font-bold sm:text-sm ${index <= step ? 'text-[#a85015] dark:text-brand-orange' : 'text-[#68758a] dark:text-hero-muted'}`}>
                <span aria-hidden="true" className={`flex size-8 items-center justify-center rounded-full ${index <= step ? 'bg-[#fff0df] dark:bg-brand-orange-tint' : 'bg-[#f3f4f6] dark:bg-panel-hover'}`}>{index < step ? '✓' : ['۱', '۲', '۳'][index]}</span>{label}
              </li>
            ))}
          </ol>

          {status === 'sent' ? <div className="py-8 text-center">
            <span aria-hidden="true" className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-50 dark:bg-green-400/15 text-2xl text-green-700 dark:text-green-300">✓</span>
            <h3 ref={successHeading} tabIndex={-1} className="mt-5 text-xl font-extrabold">درخواست شما ارسال شد.</h3>
            <p className="mt-3 text-sm leading-7 text-hero-muted">ممنون که از ایده‌تان گفتید. از طریق ایمیلی که وارد کردید با شما در ارتباط خواهیم بود.</p>
          </div> : <form onSubmit={submit} aria-busy={status === 'sending'}>
            <fieldset disabled={status === 'sending'} className="min-w-0 disabled:opacity-70">
            <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={event => setWebsite(event.target.value)} /></label></div>
            <h3 ref={headingRef} tabIndex={-1} className="text-xl font-extrabold focus:outline-none">{['در چه زمینه‌ای همراهتان باشیم؟', 'کمی بیشتر از ایده‌تان بگویید.', 'چطور با شما در ارتباط باشیم؟'][step]}</h3>
            <p className="mt-2 text-sm leading-7 text-hero-muted">{['یک خدمت انتخاب کنید یا درخواست خودتان را بنویسید.', 'نیازها و نتیجه‌ای که انتظار دارید را توضیح دهید.', 'اطلاعات تماس را وارد کنید تا درباره درخواستتان گفت‌وگو کنیم.'][step]}</p>

            {step === 0 && (
              <fieldset className="mt-6">
                <legend className="sr-only">نوع خدمت (الزامی)</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map(item => <label key={item.title} className={`relative flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#a85015] dark:has-[:focus-visible]:ring-brand-orange ${service === item.title ? 'border-[#a85015] dark:border-brand-orange bg-[#fff8f0] dark:bg-brand-orange-tint' : 'border-[#e2e6ec] dark:border-divider hover:border-[#c5aa8b] dark:hover:border-brand-orange'}`}>
                    <input type="radio" name="service" value={item.title} required checked={service === item.title} onChange={() => setService(item.title)} className="sr-only" />
                    <span aria-hidden="true" className="text-2xl text-[#a85015] dark:text-brand-orange">{item.icon}</span>
                    <span><span className="block text-sm font-bold">{item.title}</span><span className="mt-1 block text-xs leading-6 text-hero-muted">{item.description}</span></span>
                  </label>)}
                </div>
                <label className={`mt-3 flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-bold ${service === 'custom' ? 'border-[#a85015] dark:border-brand-orange bg-[#fff8f0] dark:bg-brand-orange-tint' : 'border-[#e2e6ec] dark:border-divider'}`}>
                  <input type="radio" name="service" value="custom" required checked={service === 'custom'} onChange={() => setService('custom')} className="size-4 accent-[#a85015] dark:accent-brand-orange" />درخواست دیگری دارم
                </label>
                {service === 'custom' && <label className="mt-5 block text-sm font-bold">چه خدمتی نیاز دارید؟ <span className="text-[#a85015] dark:text-brand-orange">*</span><input value={customService} onChange={event => setCustomService(event.target.value)} required pattern=".*\S.*" maxLength={150} className={fieldClass} placeholder="مثلاً مشاوره برای توسعه یک محصول" /></label>}
              </fieldset>
            )}

            {step === 1 && <div className="mt-6 space-y-5">
              <p className="rounded-lg bg-[#fff8f0] dark:bg-brand-orange-tint px-3 py-2 text-sm text-[#95420f] dark:text-brand-orange">خدمت انتخابی: {selectedService}</p>
              <label className="block text-sm font-bold">درباره پروژه <span className="text-[#a85015] dark:text-brand-orange">*</span><textarea aria-describedby="project-description-help" dir="auto" value={description} onChange={event => setDescription(event.target.value)} required minLength={10} maxLength={1500} rows={5} className={`${fieldClass} resize-y`} placeholder="چه چیزی می‌خواهید بسازید؟ چه مسئله‌ای باید حل شود؟" /></label>
              <p id="project-description-help" className="text-xs text-hero-muted">حداقل ۱۰ کاراکتر وارد کنید.</p>
              <label className="block text-sm font-bold">زمان شروع همکاری <span className="font-normal text-hero-muted">(اختیاری)</span><select value={timeline} onChange={event => setTimeline(event.target.value)} className={fieldClass}><option value="">انتخاب کنید</option><option>در اولین فرصت</option><option>تا یک ماه آینده</option><option>یک تا سه ماه آینده</option><option>فعلاً در حال بررسی هستم</option></select></label>
            </div>}

            {step === 2 && <div className="mt-6 space-y-5">
              <label className="block text-sm font-bold">نام و نام خانوادگی <span className="text-[#a85015] dark:text-brand-orange">*</span><input autoComplete="name" dir="auto" value={name} onChange={event => setName(event.target.value)} required pattern=".*\S.*" maxLength={100} className={fieldClass} /></label>
              <label className="block text-sm font-bold">ایمیل <span className="text-[#a85015] dark:text-brand-orange">*</span><input type="email" autoComplete="email" dir="ltr" value={email} onChange={event => setEmail(event.target.value)} required maxLength={150} className={fieldClass} placeholder="you@example.com" /></label>
              <label className="block text-sm font-bold">نام شرکت یا کسب‌وکار <span className="font-normal text-hero-muted">(اختیاری)</span><input autoComplete="organization" dir="auto" value={company} onChange={event => setCompany(event.target.value)} maxLength={100} className={fieldClass} /></label>
              <p className="rounded-xl bg-[#f7f8fa] dark:bg-panel-muted p-4 text-xs leading-6 text-hero-muted">اطلاعات شما فقط برای بررسی درخواست و ارتباط درباره پروژه استفاده می‌شود.</p>
            </div>}

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#e7eaf0] dark:border-divider pt-5">
              {step > 0 ? <button type="button" onClick={() => { setStep(step - 1); setStatus('idle') }} className="min-h-12 cursor-pointer rounded-xl px-4 text-sm font-bold text-hero-muted hover:bg-[#f3f4f6] dark:hover:bg-panel-hover">مرحله قبل</button> : <span className="text-xs text-hero-muted">حدود ۲ دقیقه</span>}
              <button type="submit" disabled={status === 'sending'} className={primaryClass}>{status === 'sending' ? 'در حال ارسال…' : step === 2 ? 'ارسال درخواست' : 'مرحله بعد'}<span aria-hidden="true">←</span></button>
            </div>
            </fieldset>
            {status === 'error' && <p role="alert" className="mt-4 rounded-xl bg-red-50 dark:bg-red-400/15 p-4 text-sm leading-7 text-red-800 dark:text-red-200">ارسال درخواست انجام نشد. اطلاعات شما حفظ شده است؛ لطفاً دوباره تلاش کنید.</p>}
          </form>}
        </div>
      </div>
    </section>
  )
}
