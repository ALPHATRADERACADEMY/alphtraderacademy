import { createFileRoute, Link } from "@tanstack/react-router";

import { goldButton, outlineButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { RiskNotice } from "@/components/site/risk-notice";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/learning-paths/alpha-vip")({
  head: () => ({
    meta: [
      { title: "راه سوم: دوره پولسازی با ترید VIP آلفا | Alpha Trader Academy" },
      {
        name: "description",
        content: "آشنایی با مسیر آموزشی Alpha Trader Academy و دوره پولسازی با ترید VIP.",
      },
      { property: "og:title", content: "راه سوم: دوره پولسازی با ترید VIP آلفا" },
      { property: "og:description", content: "آشنایی با مسیر آموزشی آلفا و دوره VIP." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AlphaVipPage,
});

function AlphaVipPage() {
  return (
    <>
      <PageHero
        eyebrow="مسیرهای یادگیری"
        title="راه سوم: دوره پولسازی با ترید VIP آلفا"
        subtitle="مسیر آموزشی Alpha Trader Academy را بشناسید و سپس وارد صفحه اصلی دوره شوید."
      >
        <div className="mt-8">
          <Link to="/vip-course" className={goldButton}>
            مشاهده دوره پولسازی با ترید VIP
          </Link>
        </div>
      </PageHero>

      <section className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {siteConfig.alphaVipSlots.map((slot) => (
            <article
              key={slot.title}
              className={
                slot.body
                  ? "rounded-xl border border-border bg-card p-6 shadow-card"
                  : "rounded-xl border border-dashed border-border bg-card p-6"
              }
            >
              <h2 className="text-lg font-extrabold leading-9">{slot.title}</h2>
              <p
                className={
                  slot.body
                    ? "mt-2 text-base leading-9 text-foreground/85"
                    : "mt-2 text-sm leading-8 text-muted-foreground"
                }
              >
                {slot.body ?? "معلومات این بخش به‌زودی اضافه می‌شود."}
              </p>
            </article>
          ))}
        </div>

        <RiskNotice className="mt-10" />

        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center">
          <Link to="/vip-course" className={goldButton}>
            مشاهده دوره پولسازی با ترید VIP
          </Link>
          <Link to="/learning-paths" className={outlineButton}>
            بازگشت به سه مسیر
          </Link>
        </div>
      </section>
    </>
  );
}
