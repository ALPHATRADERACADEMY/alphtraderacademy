import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ArticleCard } from "@/components/site/article-card";
import { goldButton, outlineButton } from "@/components/site/buttons";
import { RiskNotice } from "@/components/site/risk-notice";
import { articles, findArticle } from "@/content/articles";

export const Route = createFileRoute("/articles/$slug")({
  loader: ({ params }) => {
    const article = findArticle(params.slug);
    if (!article) throw notFound();
    return { title: article.title, summary: article.summary };
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [
            { title: `${loaderData.title} | Alpha Trader Academy` },
            { name: "description", content: loaderData.summary },
            { property: "og:title", content: loaderData.title },
            { property: "og:description", content: loaderData.summary },
            { property: "og:type", content: "article" },
            { name: "twitter:card", content: "summary_large_image" },
          ],
        }
      : {
          meta: [
            { title: "مقاله پیدا نشد | Alpha Trader Academy" },
            { name: "robots", content: "noindex" },
          ],
        },
  component: ArticlePage,
  notFoundComponent: ArticleNotFound,
  errorComponent: ArticleError,
});

function ArticleNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold leading-10">این مقاله پیدا نشد</h1>
      <p className="mt-3 text-muted-foreground">ممکن است آدرس اشتباه باشد یا مقاله برداشته شده باشد.</p>
      <Link to="/articles" className={`${goldButton} mt-8`}>
        همه مقالات
      </Link>
    </div>
  );
}

function ArticleError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold leading-10">این صفحه باز نشد</h1>
      <button
        type="button"
        onClick={() => {
          router.invalidate();
          reset();
        }}
        className={`${goldButton} mt-8`}
      >
        دوباره تلاش کن
      </button>
    </div>
  );
}

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = findArticle(slug);
  if (!article) return <ArticleNotFound />;
  const others = articles.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="bg-nav text-nav-foreground">
          <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
            <Link
              to="/articles"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
              همه مقالات
            </Link>
            <h1 className="mt-3 text-balance text-2xl font-extrabold leading-[1.8] sm:text-4xl sm:leading-[1.6]">
              {article.title}
            </h1>
            <p className="mt-4 text-base leading-9 text-nav-foreground/80">{article.summary}</p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
          <img
            src={article.image}
            alt={article.imageAlt}
            fetchPriority="high"
            width={1536}
            height={1024}
            className="aspect-3/2 w-full rounded-2xl object-cover shadow-card"
          />

          {article.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="border-r-4 border-primary pr-3 text-xl font-extrabold leading-10 sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-9 text-foreground/85 sm:text-lg sm:leading-10">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base leading-9 text-foreground/85 sm:text-lg"
                    >
                      <span className="mt-4 size-2 rounded-full bg-gold-gradient" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <RiskNotice className="mt-12" />

          <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:justify-center">
            <Link to="/learning-paths" className={goldButton}>
              سه مسیر یادگیری ترید
            </Link>
            <Link to="/articles" className={outlineButton}>
              همه مقالات
            </Link>
          </div>
        </div>
      </article>

      <section className="bg-muted px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-extrabold leading-10">مقالات دیگر</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
