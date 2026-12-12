import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import type { Article } from "@/content/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-transform duration-300 hover:-translate-y-1">
      <Link
        to="/articles/$slug"
        params={{ slug: article.slug }}
        className="block aspect-3/2 overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        <img
          src={article.image}
          alt=""
          loading="lazy"
          width={1536}
          height={1024}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold leading-8">
          <Link to="/articles/$slug" params={{ slug: article.slug }} className="hover:text-gold-deep">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">{article.summary}</p>
        <Link
          to="/articles/$slug"
          params={{ slug: article.slug }}
          className="mt-4 inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-gold-deep hover:underline"
          aria-label={`ادامه مطلب: ${article.title}`}
        >
          ادامه مطلب
          <ArrowLeft className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
