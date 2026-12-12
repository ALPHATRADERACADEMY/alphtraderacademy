import { createFileRoute, Link } from "@tanstack/react-router";

import { goldButton, outlineButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { selfStudySummary, selfStudyTopics } from "@/content/self-study";
import { toFaDigits } from "@/lib/site-rules";

export const Route = createFileRoute("/learning-paths/self-study")({
  head: () => ({
    meta: [
      { title: "راه اول: خودآموزی | Alpha Trader Academy" },
      {
        name: "description",
        content:
          "مزایا و چالش‌های یادگیری ترید به روش خودآموزی: هزینه، زمان، منابع پراکنده، نبود مربی و مدیریت ریسک.",
      },
      { property: "og:title", content: "راه اول: خودآموزی" },
      { property: "og:description", content: "مزایا و چالش‌های یادگیری ترید به روش خودآموزی." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SelfStudyPage,
});

function SelfStudyPage() {
  return (
    <>
      <PageHero
        eyebrow="مسیرهای یادگیری"
        title="راه اول: خودآموزی"
        subtitle="یادگیری ترید با منابع رایگان، کتاب‌ها و ویدئوهای اینترنتی؛ مزایا و چالش‌های این مسیر را کامل بخوانید."
      />

      <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        <ol className="space-y-10">
          {selfStudyTopics.map((topic, index) => (
            <li key={topic.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 sm:gap-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-nav text-lg font-extrabold text-primary sm:size-12">
                {toFaDigits(index + 1)}
              </span>
              <div className="min-w-0">
                <h2 className="text-xl font-extrabold leading-10 sm:text-2xl sm:leading-[1.7]">
                  {topic.title}
                </h2>
                {topic.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-base leading-9 text-foreground/85">
                    {paragraph}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 rounded-2xl bg-nav p-6 text-nav-foreground sm:p-8">
          <h2 className="text-xl font-extrabold text-primary">جمع‌بندی</h2>
          <p className="mt-3 text-base leading-9">{selfStudySummary}</p>
        </div>

        <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center">
          <Link to="/learning-paths/other-courses" className={goldButton}>
            راه دوم را ببین
          </Link>
          <Link to="/learning-paths" className={outlineButton}>
            بازگشت به سه مسیر
          </Link>
        </div>
      </section>
    </>
  );
}
