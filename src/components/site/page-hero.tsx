import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: string; subtitle?: string; children?: ReactNode };

/** Dark title band at the top of every inner page. */
export function PageHero({ eyebrow, title, subtitle, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-nav text-nav-foreground">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-bl from-ink via-nav to-nav"
      />
      <div
        aria-hidden="true"
        className="absolute -left-24 -top-24 -z-10 size-80 rounded-full bg-primary/15 blur-3xl"
      />
      <div className="rise-in mx-auto max-w-5xl px-4 py-14 text-center sm:py-20">
        {eyebrow ? (
          <p className="mb-4 inline-block rounded-full border border-primary/50 px-4 py-1 text-xs font-bold text-primary sm:text-sm">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-balance text-2xl font-extrabold leading-[1.7] sm:text-4xl sm:leading-[1.6]">
          {title}
        </h1>
        {subtitle ? (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-nav-foreground/80 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
