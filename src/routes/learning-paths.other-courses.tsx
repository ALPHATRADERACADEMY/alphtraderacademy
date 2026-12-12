import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { goldButton, outlineButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import {
  otherCoursesBenefits,
  otherCoursesLimits,
  otherCoursesSummary,
} from "@/content/other-courses";
import { toFaDigits } from "@/lib/site-rules";

export const Route = createFileRoute("/learning-paths/other-courses")({
  head: () => ({
    meta: [
      { title: "راه دوم: اشتراک در دوره‌های آموزشی دیگران | Alpha Trader Academy" },
      {
        name: "description",
        content:
          "مزایا و محدودیت‌های اشتراک در دوره‌های مختلف ترید و نکته‌هایی که باید پیش از ثبت‌نام بررسی کنید.",
      },
      { property: "og:title", content: "راه دوم: اشتراک در دوره‌های آموزشی دیگران" },
      { property: "og:description", content: "مزایا، محدودیت‌ها و نکته‌های پیش از ثبت‌نام." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OtherCoursesPage,
});

function OtherCoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="مسیرهای یادگیری"
        title="راه دوم: اشتراک در دوره‌های آموزشی دیگران"
        subtitle="دوره‌های آموزشی ترید چه مزایایی دارند و پیش از ثبت‌نام چه چیزهایی را باید بررسی کرد؟"
      />

      <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h2 className="border-r-4 border-primary pr-3 text-2xl font-extrabold leading-10">مزایا</h2>
        <ul className="mt-6 space-y-4">
          {otherCoursesBenefits.map((item) => (
            <li
              key={item.title}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-xl border border-border bg-card p-5 shadow-card"
            >
              <span className="mt-1 flex size-8 items-center justify-center rounded-full bg-gold-gradient text-primary-foreground">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold leading-9">{item.title}</h3>
                <p className="mt-1 text-base leading-9 text-foreground/85">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 border-r-4 border-primary pr-3 text-2xl font-extrabold leading-10">
          محدودیت‌ها و نکات قابل بررسی
        </h2>
        <ol className="mt-6 space-y-8">
          {otherCoursesLimits.map((item, index) => (
            <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 sm:gap-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-nav text-lg font-extrabold text-primary">
                {toFaDigits(index + 1)}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-extrabold leading-9 sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-base leading-9 text-foreground/85">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-2xl bg-nav p-6 text-nav-foreground sm:p-8">
          <h2 className="text-xl font-extrabold text-primary">جمع‌بندی</h2>
          <p className="mt-3 text-base leading-9">{otherCoursesSummary}</p>
        </div>

        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center">
          <Link to="/learning-paths/alpha-vip" className={goldButton}>
            راه سوم را ببین
          </Link>
          <Link to="/learning-paths" className={outlineButton}>
            بازگشت به سه مسیر
          </Link>
        </div>
      </section>
    </>
  );
}
