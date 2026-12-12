import { Link } from "@tanstack/react-router";

import type { learningPaths } from "@/content/learning-paths";

import { goldButton } from "./buttons";

type Path = (typeof learningPaths)[number];

/** Learning-path card of the home page. */
export function PathCard({ path }: { path: Path }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-nav-foreground/15 bg-ink/80 text-nav-foreground shadow-card backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1.5">
      <div className="relative aspect-3/2 overflow-hidden">
        <img
          src={path.image}
          alt={path.imageAlt}
          loading="lazy"
          width={1536}
          height={1024}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 rounded-full bg-gold-gradient px-3 py-1 text-xs font-extrabold text-primary-foreground">
          {path.step}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-extrabold leading-9">{path.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-8 text-nav-foreground/80">{path.short}</p>
        <Link to={path.to} className={`${goldButton} mt-6 w-full`}>
          اینجا را باز کن تا بفهمی
        </Link>
      </div>
    </article>
  );
}
