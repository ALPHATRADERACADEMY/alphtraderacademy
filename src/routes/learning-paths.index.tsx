import { createFileRoute, Link } from "@tanstack/react-router";

import { ArticleCard } from "@/components/site/article-card";
import { goldButton, outlineButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { articles } from "@/content/articles";
import { learningPaths } from "@/content/learning-paths";

export const Route = createFileRoute("/learning-paths/")({
  head: () => ({
    meta: [
      { title: "سه راه برای یادگیری ترید | Alpha Trader Academy" },
      {
        name: "description",
        content:
          "خودآموزی، اشتراک در دوره‌های دیگران یا دوره پولسازی با ترید VIP آلفا؛ سه مسیر یادگیری ترید را با جزئیات مقایسه کنید.",
      },
      { property: "og:title", content: "سه راه برای یادگیری ترید" },
      { property: "og:description", content: "سه مسیر یادگیری ترید را با جزئیات مقایسه کنید." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LearningPathsPage,
});

function LearningPathsPage() {
  return (
    <>
      <PageHero
        title="چطور ترید را یاد بگیریم و بی‌دردسر حسابی پولدار شویم؟"
        subtitle="سه راه برای یادگیری ترید"
      />

      <section className="mx-auto max-w-5xl space-y-8 px-4 py-12 md:space-y-12 md:py-16">
        {learningPaths.map((path, index) => (
          <article
            key={path.to}
            className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-card md:grid-cols-2"
          >
            <div className={`aspect-3/2 md:aspect-auto ${index % 2 === 1 ? "md:order-2" : ""}`}>
              <img
                src={path.image}
                alt={path.imageAlt}
                loading={index === 0 ? "eager" : "lazy"}
                width={1536}
                height={1024}
                className="size-full object-cover"
              />
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="self-start rounded-full bg-gold-gradient px-3 py-1 text-xs font-extrabold text-primary-foreground">
                {path.step}
              </p>
              <h2 className="mt-4 text-2xl font-extrabold leading-10">{path.title}</h2>
              <p className="mt-3 flex-1 text-base leading-9 text-muted-foreground">{path.detail}</p>
              <Link to={path.to} className={`${outlineButton} mt-6 self-start`}>
                ورود به صفحه این مسیر
              </Link>
            </div>
          </article>
        ))}

        <div className="pt-2 text-center">
          <Link to="/vip-course" className={`${goldButton} px-12 text-lg`}>
            قدم بعدی را بردار
          </Link>
        </div>
      </section>

      <section className="bg-muted px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-extrabold leading-10 sm:text-3xl sm:leading-[1.6]">
            جدیدترین مقالات درباره ترید و ارزهای دیجیتال
          </h2>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-gold-gradient" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/articles" className={outlineButton}>
              همه مقالات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
