import { createFileRoute, Link } from "@tanstack/react-router";
import { Play } from "lucide-react";

import welcomeBackdrop from "@/assets/course-crypto.jpg";
import { goldButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { VipSubNav } from "@/components/site/vip-sub-nav";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/vip-course/welcome")({
  head: () => ({
    meta: [
      { title: "به دنیای ارزهای دیجیتال خوش آمدید | Alpha Trader Academy" },
      {
        name: "description",
        content: "ویدئوی خوش‌آمدگویی دوره پولسازی با ترید VIP در آلفا تریدر آکادمی.",
      },
      { property: "og:title", content: "به دنیای ارزهای دیجیتال خوش آمدید" },
      { property: "og:description", content: "ویدئوی خوش‌آمدگویی دوره پولسازی با ترید VIP." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WelcomePage,
});

function WelcomePage() {
  const video = siteConfig.welcomeVideo;

  return (
    <>
      <PageHero eyebrow="دوره پولسازی با ترید VIP" title="به دنیای ارزهای دیجیتال خوش آمدید" />
      <VipSubNav />

      <section className="bg-ink px-4 py-12 text-nav-foreground md:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="relative isolate aspect-video overflow-hidden rounded-2xl border border-primary/40 shadow-gold">
            {video ? (
              <video
                controls
                playsInline
                preload="none"
                {...(video.poster ? { poster: video.poster } : {})}
                className="size-full bg-ink object-contain"
              >
                <source src={video.src} />
              </video>
            ) : (
              <>
                <img
                  src={welcomeBackdrop}
                  alt=""
                  width={1536}
                  height={1024}
                  className="absolute inset-0 -z-20 size-full object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/75" />
                <div className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center">
                  <span className="flex size-16 items-center justify-center rounded-full border-2 border-primary text-primary sm:size-20">
                    <Play className="size-7 fill-primary sm:size-9" aria-hidden="true" />
                  </span>
                  <p className="text-base font-bold leading-8 sm:text-lg">
                    ویدئوی خوش‌آمدگویی به‌زودی در اینجا قرار می‌گیرد.
                  </p>
                </div>
              </>
            )}
          </div>

          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row">
            <Link to="/vip-course/benefits" className={goldButton}>
              دستاوردهای دوره را ببین
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
