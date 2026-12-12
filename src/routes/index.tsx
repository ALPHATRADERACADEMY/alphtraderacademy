import { createFileRoute, Link } from "@tanstack/react-router";

import heroMarket from "@/assets/hero-market.jpg";
import luxuryCar from "@/assets/luxury-car.jpg";
import { goldButton, outlineOnDarkButton } from "@/components/site/buttons";
import { CandleChart } from "@/components/site/candle-chart";
import { PathCard } from "@/components/site/path-card";
import { WhatsappLink } from "@/components/site/whatsapp-link";
import { learningPaths } from "@/content/learning-paths";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alpha Trader Academy | از دانستن تا توانستن" },
      {
        name: "description",
        content:
          "آلفا تریدر آکادمی: چطور از یک علاقه‌مند به ترید، به یک تریدر مستقل تبدیل شویم؟ سه مسیر یادگیری ترید را بررسی کنید.",
      },
      { property: "og:title", content: "Alpha Trader Academy | از دانستن تا توانستن" },
      {
        property: "og:description",
        content: "سه مسیر یادگیری ترید و دوره پولسازی با ترید VIP آلفا.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-ink text-nav-foreground">
        <img
          src={heroMarket}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-30 size-full object-cover"
        />
        <CandleChart className="absolute inset-x-0 bottom-0 -z-20 h-3/5 opacity-35 sm:opacity-45" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-ink/85 via-ink/70 to-ink/90"
        />

        <div className="rise-in mx-auto w-full max-w-4xl px-4 py-20 text-center">
          <h1 className="text-balance text-3xl font-extrabold leading-[1.7] sm:text-5xl sm:leading-[1.6] lg:text-6xl lg:leading-[1.5]">
            از دانستن تا توانستن، فاصله‌ای به نام <span className="text-gold-gradient">یادگیری</span>{" "}
            است.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-9 text-nav-foreground/85 sm:text-2xl sm:leading-10">
            چطور از یک علاقه‌مند به ترید، به یک تریدر مستقل تبدیل شویم؟
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <Link to="/vip-course" className={goldButton}>
              اولین قدم را بردار
            </Link>
            <WhatsappLink purpose="contact" className={outlineOnDarkButton}>
              با ما در ارتباط شو
            </WhatsappLink>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-ink text-nav-foreground">
        <img
          src={luxuryCar}
          alt=""
          loading="lazy"
          width={1792}
          height={1008}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-ink/80 via-ink/75 to-ink/95"
        />

        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-3xl font-extrabold leading-[1.7] sm:text-4xl sm:leading-[1.6] lg:text-5xl lg:leading-[1.5]">
              چطور ترید را یاد بگیریم و بی‌دردسر حسابی{" "}
              <span className="text-gold-gradient">پولدار</span> شویم؟
            </h2>
            <p className="mt-5 text-base leading-8 text-nav-foreground/85 sm:text-lg sm:leading-9">
              برای یادگیری ترید سه مسیر پیش روی شماست. هر مسیر را بررسی کنید و با آگاهی تصمیم
              بگیرید.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {learningPaths.map((path) => (
              <PathCard key={path.to} path={path} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
