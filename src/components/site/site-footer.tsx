import { Link } from "@tanstack/react-router";

import logo from "@/assets/academy-logo.jpg.asset.json";
import { siteConfig } from "@/lib/site-config";
import { normalizeWhatsappNumber } from "@/lib/site-rules";

import { WhatsappLink } from "./whatsapp-link";

const links = [
  { to: "/", label: "صفحه اصلی" },
  { to: "/vip-course", label: "دوره VIP" },
  { to: "/learning-paths", label: "مسیرهای یادگیری" },
  { to: "/articles", label: "مقالات" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-ink text-nav-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[auto_1fr_1fr]">
        <img
          src={logo.url}
          alt="لوگوی Alpha Trader Academy"
          loading="lazy"
          width={640}
          height={640}
          className="size-36 mix-blend-screen"
        />

        <div>
          <h2 className="border-b border-primary/60 pb-2 text-base font-bold">صفحه‌های سایت</h2>
          <ul className="mt-4 grid gap-1 text-sm text-nav-foreground/80">
            {links.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="inline-flex min-h-10 items-center hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="border-b border-primary/60 pb-2 text-base font-bold">ارتباط با ما</h2>
          <p className="mt-4 text-sm leading-7 text-nav-foreground/80">
            برای پرسش درباره دوره و ثبت‌نام، در واتساپ به ما پیام بدهید.
          </p>
          <WhatsappLink
            purpose="contact"
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/60 px-4 text-sm font-bold text-primary hover:bg-primary hover:text-primary-foreground"
          >
            <span dir="ltr">+{normalizeWhatsappNumber(siteConfig.whatsapp.number)}</span>
          </WhatsappLink>
        </div>
      </div>

      <div className="border-t border-nav-foreground/10">
        <div className="mx-auto max-w-6xl space-y-2 px-4 py-5 text-xs leading-6 text-nav-foreground/60">
          <p>
            ترید و ارزهای دیجیتال با ریسک از دست رفتن سرمایه همراه است. هیچ آموزشی سود یا درآمد را
            تضمین نمی‌کند.
          </p>
          <p>تمامی حقوق برای Alpha Trader Academy محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}
