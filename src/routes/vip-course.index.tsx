import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Award, BookOpen, MessageCircleQuestion, PlayCircle, Users } from "lucide-react";

import { goldButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { RiskNotice } from "@/components/site/risk-notice";
import { VipSubNav } from "@/components/site/vip-sub-nav";
import { WhatsappLink } from "@/components/site/whatsapp-link";
import { siteConfig } from "@/lib/site-config";
import { toFaDigits } from "@/lib/site-rules";

export const Route = createFileRoute("/vip-course/")({
  head: () => ({
    meta: [
      { title: "دوره پولسازی با ترید VIP | Alpha Trader Academy" },
      {
        name: "description",
        content:
          "معرفی دوره پولسازی با ترید VIP آلفا: مدرس دوره، قیمت و تخفیف، و ثبت‌نام از طریق واتساپ.",
      },
      { property: "og:title", content: "دوره پولسازی با ترید VIP | Alpha Trader Academy" },
      { property: "og:description", content: "معرفی دوره، مدرس، قیمت و ثبت‌نام." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VipCoursePage,
});

const pages = [
  {
    to: "/vip-course/welcome",
    icon: PlayCircle,
    title: "به دنیای ارزهای دیجیتال خوش آمدید",
    text: "ویدئوی خوش‌آمدگویی دوره را اینجا ببینید.",
  },
  {
    to: "/vip-course/benefits",
    icon: BookOpen,
    title: "بعد از ثبت‌نام چه چیزی به دست می‌آورم؟",
    text: "۲۱ فصل دوره و دستاوردهای آن.",
  },
  {
    to: "/vip-course/questions",
    icon: MessageCircleQuestion,
    title: "آیا از شرایط فعلی زندگی‌ات راضی هستی؟",
    text: "پرسش‌هایی که شاید دغدغه شما هم باشد.",
  },
  {
    to: "/vip-course/students",
    icon: Users,
    title: "تجربه شاگردان آلفا",
    text: "ویدئو، پیام صوتی و پیام‌های واقعی شاگردان.",
  },
] as const;

function VipCoursePage() {
  const { course, instructor } = siteConfig;

  return (
    <>
      <PageHero eyebrow="Alpha Trader Academy" title={course.name} />
      <VipSubNav />

      <section className="mx-auto grid max-w-5xl gap-8 px-4 py-12 md:grid-cols-2 md:items-center md:py-16">
        <div className="overflow-hidden rounded-xl border border-border shadow-card">
          <img
            src={instructor.photo.src}
            alt={instructor.photo.alt}
            width={instructor.photo.width}
            height={instructor.photo.height}
            fetchPriority="high"
            className="aspect-4/5 size-full object-cover object-[28%_center] sm:aspect-square"
          />
        </div>
        <div>
          <p className="text-sm font-bold text-gold-deep">معرفی مدرس</p>
          <h2 className="mt-2 text-2xl font-extrabold leading-10 sm:text-3xl sm:leading-[1.6]">
            نعمت‌الله رضویزاده
          </h2>
          <p className="mt-5 border-r-4 border-primary pr-4 text-base leading-9 sm:text-lg sm:leading-10">
            {instructor.intro}
          </p>
        </div>
      </section>

      <section className="bg-nav px-4 py-12 text-nav-foreground md:py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-primary/40 bg-ink p-6 text-center shadow-gold sm:p-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/50 px-4 py-1 text-sm font-bold text-primary">
            <Award className="size-4" aria-hidden="true" />
            {toFaDigits(course.discountPercent)} درصد تخفیف
          </p>
          <h2 className="mt-5 text-2xl font-extrabold leading-10 sm:text-3xl">{course.name}</h2>
          <div className="mt-6 flex flex-col items-center gap-1">
            <p className="text-lg text-nav-foreground/60">
              <span className="sr-only">قیمت اصلی: </span>
              <s>
                {toFaDigits(course.originalPrice)} {course.currencyLabel}
              </s>
            </p>
            <p className="text-gold-gradient text-6xl font-extrabold leading-tight sm:text-7xl">
              <span className="sr-only">قیمت نهایی: </span>
              {toFaDigits(course.finalPrice)}{" "}
              <span className="text-3xl sm:text-4xl">{course.currencyLabel}</span>
            </p>
          </div>
          <WhatsappLink purpose="signup" className={`${goldButton} mt-8 w-full sm:w-auto sm:px-12`}>
            ثبت‌نام همین حالا
          </WhatsappLink>
          <p className="mt-4 text-sm leading-7 text-nav-foreground/70">
            با زدن این دکمه واتساپ باز می‌شود و پیام ثبت‌نام آماده است.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <h2 className="text-center text-2xl font-extrabold leading-10">بیشتر با دوره آشنا شوید</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {pages.map((page) => (
            <Link
              key={page.to}
              to={page.to}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition-colors hover:border-gold-deep"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-nav text-primary">
                <page.icon className="size-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-base font-extrabold leading-8">{page.title}</span>
                <span className="block text-sm leading-7 text-muted-foreground">{page.text}</span>
              </span>
              <ArrowLeft
                className="size-5 text-gold-deep transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
        <RiskNotice className="mt-10" />
      </section>
    </>
  );
}
