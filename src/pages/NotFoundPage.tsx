import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <section className="py-12">
      <p className="text-sm font-medium text-[#a85015] dark:text-brand-orange">404</p>
      <h1 className="mt-4 text-4xl font-bold tracking-tight">صفحه پیدا نشد</h1>
      <p className="mt-4 text-hero-muted">صفحه موردنظر پیدا نشد. برای دیدن خدمات، دوره‌ها و نمونه‌کارها به صفحه اصلی بروید.</p>
      <Link to="/" className="mt-8 inline-block text-[#a85015] dark:text-brand-orange hover:underline">بازگشت به صفحه اصلی</Link>
    </section>
  )
}
