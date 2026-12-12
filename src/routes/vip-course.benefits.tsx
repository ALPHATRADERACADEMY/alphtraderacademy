import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { goldButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { RiskNotice } from "@/components/site/risk-notice";
import { VipSubNav } from "@/components/site/vip-sub-nav";
import { WhatsappLink } from "@/components/site/whatsapp-link";
import { siteConfig } from "@/lib/site-config";
import { toFaDigits } from "@/lib/site-rules";

export const Route = createFileRoute("/vip-course/benefits")({
  head: () => ({
    meta: [
      { title: "دستاوردهای دوره پولسازی با ترید VIP | Alpha Trader Academy" },
      {
        name: "description",
        content:
          "بعد از ثبت‌نام در دوره پولسازی با ترید VIP چه چیزی به دست می‌آورم؟ ۲۱ فصل، بدون پیش‌نیاز و آموزش گام‌به‌گام.",
      },
      { property: "og:title", content: "دستاوردهای دوره پولسازی با ترید VIP" },
      { property: "og:description", content: "۲۱ فصل، بدون پیش‌نیاز، آموزش گام‌به‌گام." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BenefitsPage,
});

const points = [
  "بدون هیچ‌گونه پیش‌نیاز.",
  "آموزش گام‌به‌گام از صفر تا سطح فوق‌حرفه‌ای در ترید.",
  "هدف دوره این است که دانش‌آموز پس از یادگیری بتواند مستقل‌تر عمل کند و برای یادگیری موضوعات پایه به آموزش‌های پراکنده وابسته نباشد.",
  "اعطای مدرک INPT.",
];

function BenefitsPage() {
  const { course, chapters } = siteConfig;

  return (
    <>
      <PageHero
        eyebrow="دوره پولسازی با ترید VIP"
        title="من بعد از ثبت‌نام در دوره پولسازی با ترید VIP چه چیزی به دست می‌آورم؟"
      />
      <VipSubNav />

      <section className="bg-ink px-4 py-12 text-center text-nav-foreground md:py-16">
        <p className="text-gold-gradient text-[9rem] font-extrabold leading-none sm:text-[14rem]">
          {toFaDigits(course.chapterCount)}
        </p>
        <p className="mt-2 text-4xl font-extrabold sm:text-6xl">فصل</p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <ul className="grid gap-4">
          {points.map((point) => (
            <li
              key={point}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-xl border border-border bg-card p-5 shadow-card"
            >
              <span className="mt-0.5 flex size-8 items-center justify-center rounded-full bg-gold-gradient text-primary-foreground">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <span className="text-base font-bold leading-9 sm:text-lg">{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-muted px-4 py-12 md:py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-2xl font-extrabold leading-10 sm:text-3xl">
            {toFaDigits(course.chapterCount)} فصل دوره
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-7 text-muted-foreground">
            عنوان و محتوای هر فصل به‌زودی در جایگاه خودش اضافه می‌شود.
          </p>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map((chapter) => (
              <li
                key={chapter.number}
                className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-lg border border-border bg-card p-4"
              >
                <span className="flex size-11 items-center justify-center rounded-md bg-nav text-base font-extrabold text-primary">
                  {toFaDigits(chapter.number)}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-extrabold">
                    فصل {toFaDigits(chapter.number)}
                  </span>
                  <span
                    className={
                      chapter.title
                        ? "block text-sm leading-7"
                        : "block text-sm leading-7 text-muted-foreground"
                    }
                  >
                    {chapter.title ?? "عنوان این فصل به‌زودی اضافه می‌شود"}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 text-center">
            <WhatsappLink purpose="signup" className={goldButton}>
              ثبت‌نام همین حالا
            </WhatsappLink>
          </div>
          <RiskNotice className="mt-10" />
        </div>
      </section>
    </>
  );
}
