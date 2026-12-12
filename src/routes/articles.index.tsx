import { createFileRoute } from "@tanstack/react-router";

import { ArticleCard } from "@/components/site/article-card";
import { PageHero } from "@/components/site/page-hero";
import { articles } from "@/content/articles";

export const Route = createFileRoute("/articles/")({
  head: () => ({
    meta: [
      { title: "مقالات ترید و ارزهای دیجیتال | Alpha Trader Academy" },
      {
        name: "description",
        content:
          "مقاله‌های آموزشی آلفا تریدر آکادمی درباره ترید، مدیریت سرمایه، مدیریت ریسک و اشتباه‌های رایج تازه‌کارها.",
      },
      { property: "og:title", content: "مقالات ترید و ارزهای دیجیتال" },
      { property: "og:description", content: "مقاله‌های آموزشی درباره ترید و ارزهای دیجیتال." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArticlesPage,
});

function ArticlesPage() {
  return (
    <>
      <PageHero
        title="جدیدترین مقالات درباره ترید و ارزهای دیجیتال"
        subtitle="آموزش‌های ساده و کاربردی برای کسانی که می‌خواهند ترید را اصولی یاد بگیرند."
      />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
