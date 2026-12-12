import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import logoMark from "@/assets/academy-logo-mark.jpg.asset.json";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { WhatsappLink } from "./whatsapp-link";

const navItems = [
  { to: "/", label: "صفحه اصلی", exact: true },
  { to: "/vip-course", label: "دوره VIP", exact: false },
  { to: "/learning-paths", label: "مسیرهای یادگیری", exact: false },
  { to: "/articles", label: "مقالات", exact: false },
] as const;

const desktopLink =
  "relative py-2 text-sm font-bold text-nav-foreground/80 transition-colors hover:text-primary";
const mobileLink =
  "flex min-h-14 items-center border-b border-nav-foreground/10 text-base font-bold hover:text-primary";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-nav-foreground/10 bg-ink text-nav-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex min-w-0 shrink-0 items-center gap-2">
          <img
            src={logoMark.url}
            alt=""
            width={420}
            height={265}
            className="h-10 w-auto mix-blend-screen"
          />
          <span dir="ltr" className="text-sm font-extrabold leading-tight tracking-wide sm:text-base">
            Alpha Trader <span className="text-primary">Academy</span>
          </span>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              className={desktopLink}
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
          <WhatsappLink purpose="contact" showIcon={false} className={desktopLink}>
            ارتباط با ما
          </WhatsappLink>
        </nav>

        <Link
          to="/vip-course"
          className="hidden min-h-10 items-center rounded-md bg-gold-gradient px-4 text-sm font-bold text-primary-foreground md:inline-flex"
        >
          ثبت‌نام دوره VIP
        </Link>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="باز کردن منو"
            className="inline-flex size-11 items-center justify-center rounded-md text-nav-foreground hover:bg-nav-foreground/10 md:hidden"
          >
            <Menu className="size-6" />
          </SheetTrigger>
          <SheetContent side="right" className="border-nav bg-ink text-nav-foreground">
            <SheetTitle className="px-6 pt-6 text-nav-foreground">منوی سایت</SheetTitle>
            <nav aria-label="منوی موبایل" className="flex flex-col px-6 pb-6">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.exact }}
                  onClick={() => setOpen(false)}
                  className={mobileLink}
                  activeProps={{ className: "text-primary" }}
                >
                  {item.label}
                </Link>
              ))}
              <WhatsappLink purpose="contact" onClick={() => setOpen(false)} className={`${mobileLink} gap-2`}>
                ارتباط با ما
              </WhatsappLink>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
