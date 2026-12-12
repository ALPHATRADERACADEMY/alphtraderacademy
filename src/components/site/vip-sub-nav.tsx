import { Link } from "@tanstack/react-router";

const items = [
  { to: "/vip-course", label: "معرفی دوره" },
  { to: "/vip-course/welcome", label: "خوش‌آمدگویی" },
  { to: "/vip-course/benefits", label: "دستاوردهای دوره" },
  { to: "/vip-course/questions", label: "دغدغه‌های شما" },
  { to: "/vip-course/students", label: "تجربه شاگردان" },
] as const;

/** Links between the pages of the VIP course. */
export function VipSubNav() {
  return (
    <nav aria-label="صفحه‌های دوره VIP" className="border-b border-border bg-card">
      <ul className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3">
        {items.map((item) => (
          <li key={item.to} className="shrink-0">
            <Link
              to={item.to}
              activeOptions={{ exact: true }}
              className="inline-flex min-h-11 items-center rounded-full border border-border px-4 text-sm font-bold text-muted-foreground transition-colors hover:border-gold-deep hover:text-foreground"
              activeProps={{
                className: "border-transparent bg-nav text-nav-foreground hover:text-nav-foreground",
              }}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
