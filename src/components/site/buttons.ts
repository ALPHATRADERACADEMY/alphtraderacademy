const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-7 py-3 text-base font-bold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Main gold button. */
export const goldButton = `${base} bg-gold-gradient text-primary-foreground shadow-gold`;

/** Secondary button for dark backgrounds. */
export const outlineOnDarkButton = `${base} border border-nav-foreground/45 text-nav-foreground hover:border-primary hover:text-primary`;

/** Secondary button for light backgrounds. */
export const outlineButton = `${base} border border-nav/25 text-foreground hover:border-gold-deep hover:text-gold-deep`;
