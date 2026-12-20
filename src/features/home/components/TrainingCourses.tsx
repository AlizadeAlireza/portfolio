import blockchainImage from "../../../assets/courses/dbbcc70bb8e5e7afcaada9890dd2edbb.webp";
import solidityIntroImage from "../../../assets/courses/89872eaea742d65915e20b4bf56c5903.webp";
import solidityIntermediateImage from "../../../assets/courses/solidity-intermediate-optimized.webp";

type Course = {
  id: string;
  title: string;
  description: string;
  image: string
  width: number
  height: number;
  level: string;
  duration?: string;
  url?: string;
} & (
  | { status: "available"; topics: string[] }
  | { status: "coming-soon" }
);

const courses: Course[] = [
  {
    id: "blockchain",
    title: "مقدمه ای بر بلاکچین، قرار دادهای هوشمند و کیف پول ها",
    description:
      "با مفاهیم پایه بلاکچین، کاربرد قراردادهای هوشمند و نقش کیف پول در انجام تراکنش‌ها آشنا شوید.",
    image: blockchainImage,
    width: 267,
    height: 150,
    level: "مقدماتی",
    duration: "۲ ساعت",
    url: "https://maktabkhooneh.org/course/آموزش-مقدماتی-بلاکچین-تراکنش-زبان-ساده-mk12163/",
    status: "available",
    topics: ["ساختار بلاکچین و تراکنش‌ها", "مبانی قراردادهای هوشمند", "کیف پول‌ها و کلیدهای عمومی و خصوصی"],
  },
  {
    id: "solidity-intro",
    title: "دوره ی مقدماتی برنامه نویسی بلاکچین با سالیدیتی",
    description:
      "با ساختار زبان سالیدیتی آشنا شوید و اولین قرارداد هوشمند خود را بنویسید و آزمایش کنید.",
    image: solidityIntroImage,
    width: 267,
    height: 150,
    level: "مقدماتی",
    duration: "۴ ساعت",
    url: "https://maktabkhooneh.org/course/آموزش-برنامه-نویسی-بلاکچین-سالیدیتی-mk12647/",
    status: "available",
    topics: ["انواع داده و متغیرها در سالیدیتی", "توابع و ساختار قرارداد", "نوشتن و آزمایش یک قرارداد ساده"],
  },
  {
    id: "solidity-intermediate",
    title: "دوره ی متوسط برنامه نویسی بلاکچین با سالیدیتی",
    description:
      "مهارت‌های سالیدیتی خود را با ساخت و آزمایش قراردادهای هوشمند پیچیده‌تر گسترش دهید.",
    image: solidityIntermediateImage,
    width: 800,
    height: 341,
    level: "متوسط",
    status: "coming-soon",
  },
];

const iconPaths = {
  clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  level: "M5 19v-4m7 4V9m7 10V4",
  chevron: "m6 9 6 6 6-6",
};

const metadataTagClass =
  "inline-flex items-center gap-1.5 rounded-full bg-brand-orange-tint px-3 py-1.5 [&_svg]:text-brand-orange";

function CourseIcon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function CourseCard({ course }: { course: Course }) {
  const titleId = `course-${course.id}-title`;
  const available = course.status === "available";

  return (
    <article
      id={`course-${course.id}`}
      tabIndex={-1}
      aria-labelledby={titleId}
      className={`group/course relative scroll-mt-24 flex h-full flex-col overflow-hidden rounded-2xl border border-[#e7eaf0] dark:border-divider shadow-[0_8px_24px_#09152d0d] ${available ? "bg-panel hover:z-10 hover:shadow-[0_14px_32px_#09152d1a] motion-safe:transition motion-safe:duration-200 motion-safe:hover:scale-[1.035]" : "bg-[#f3f4f6] dark:bg-panel-hover text-[#4b5563] dark:text-hero-muted grayscale"}`}
    >
      <div className="relative aspect-[2.35] overflow-hidden bg-hero-ink dark:bg-[#121c2c]">
        <img
          src={course.image}
          alt=""
          width={course.width}
          height={course.height}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
        <span className="absolute end-3 top-3 rounded-full bg-brand-orange px-3 py-1 text-xs font-extrabold text-on-brand sm:text-sm">
          {available ? `دوره ${course.level}` : "به زودی"}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3
          id={titleId}
          className={`text-[1.375rem] leading-[1.4] font-bold ${available ? "transition-colors group-hover/course:text-brand-accent group-focus-within/course:text-brand-accent motion-reduce:transition-none" : ""}`}
        >
          {course.title}
        </h3>
        <p className="mt-4 mb-4 text-[0.975rem] leading-relaxed text-hero-muted">
          {course.description}
        </p>
        <ul className="mt-auto flex flex-wrap gap-2 text-sm font-bold text-hero-ink">
          <li className={metadataTagClass}>
            <CourseIcon name="level" />
            {course.level}
          </li>
          {course.duration && (
            <li className={metadataTagClass}>
              <CourseIcon name="clock" />
              {course.duration}
            </li>
          )}
        </ul>

        {available && (
          <details name="course-details" className="group mt-4 border-t border-[#e7eaf0] dark:border-divider pt-2">
            <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-md text-sm font-bold text-[#24466d] dark:text-hero-ink hover:underline [&::-webkit-details-marker]:hidden">
              مشاهده جزئیات
              <span className="group-open:rotate-180"><CourseIcon name="chevron" /></span>
            </summary>
            <ul className="list-disc space-y-1 ps-5 pb-2 text-sm leading-relaxed text-hero-muted">
              {course.topics.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </details>
        )}
        {course.url && (
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`مشاهده دوره در مکتب‌خونه: ${course.title}`}
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-orange px-4 py-2 text-sm font-bold text-on-brand transition-colors hover:bg-brand-orange/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          >
            مشاهده دوره در مکتب‌خونه
          </a>
        )}
      </div>
    </article>
  );
}

export default function TrainingCourses() {
  return (
    <section
      id="courses"
      tabIndex={-1}
      aria-labelledby="training-courses-title"
      className="scroll-mt-24 bg-canvas bg-[radial-gradient(ellipse_at_8%_0%,var(--color-brand-orange-tint),transparent_35%)] py-12 text-hero-ink sm:py-16 lg:py-[4.5rem]"
    >
      <div className="mx-auto w-[min(100%-2.5rem,68rem)]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-2 text-sm font-bold text-brand-orange sm:text-base">دوره‌های آموزشی</p>
          <h2
            id="training-courses-title"
            className="text-[clamp(1.75rem,4vw,2.75rem)] leading-[1.25] font-extrabold"
          >
            یادگیری حرفه‌ای، ساخت آینده‌ای بهتر
          </h2>
          <p className="mt-3 text-base leading-relaxed text-hero-muted sm:text-lg">
            با دوره‌های تخصصی ما مهارت‌های فنی خود را ارتقا دهید و در مسیر پیشرفت قدم بردارید.
          </p>
        </div>

        <ul className="mx-auto mt-8 grid max-w-md gap-5 sm:mt-10 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {courses.map((course) => (
            <li key={course.id} className="min-w-0">
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
