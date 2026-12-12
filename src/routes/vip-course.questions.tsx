import { createFileRoute, Link } from "@tanstack/react-router";

import { goldButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { RiskNotice } from "@/components/site/risk-notice";
import { VipSubNav } from "@/components/site/vip-sub-nav";
import { vipQuestions } from "@/content/vip-questions";
import { toFaDigits } from "@/lib/site-rules";

export const Route = createFileRoute("/vip-course/questions")({
  head: () => ({
    meta: [
      { title: "آیا از شرایط فعلی زندگی‌ات راضی هستی؟ | Alpha Trader Academy" },
      {
        name: "description",
        content:
          "پرسش‌ها و دغدغه‌هایی که بسیاری از مخاطبان دوره پولسازی با ترید VIP با آن روبه‌رو هستند.",
      },
      { property: "og:title", content: "آیا از شرایط فعلی زندگی‌ات راضی هستی؟" },
      { property: "og:description", content: "پرسش‌ها و دغدغه‌های مخاطبان دوره VIP." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuestionsPage,
});

function QuestionsPage() {
  return (
    <>
      <PageHero
        eyebrow="دوره پولسازی با ترید VIP"
        title="آیا از شرایط فعلی زندگی‌ات راضی هستی؟"
      />
      <VipSubNav />

      <section className="bg-background px-4 py-12 md:py-16">
        <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl bg-nav px-5 py-10 text-nav-foreground shadow-card sm:px-12 sm:py-14">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 -z-10 size-72 rounded-full bg-primary/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 -z-10 size-80 rounded-full bg-primary/10 blur-3xl"
          />
          <p className="text-center text-lg font-bold leading-9 text-primary sm:text-xl">
            چند لحظه صادقانه به این پرسش‌ها فکر کن…
          </p>
          <ol className="mt-8 md:columns-2 md:gap-12">
            {vipQuestions.map((question, index) => (
              <li
                key={question}
                className="grid break-inside-avoid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 border-b border-nav-foreground/12 py-4"
              >
                <span className="text-gold-gradient w-8 text-xl font-extrabold">
                  {toFaDigits(String(index + 1).padStart(2, "0"))}
                </span>
                <span className="text-base font-medium leading-9 sm:text-lg">{question}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto mt-10 max-w-5xl">
          <RiskNotice />
          <div className="mt-10 text-center">
            <Link to="/vip-course" className={goldButton}>
              مشاهده دوره پولسازی با ترید VIP
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
