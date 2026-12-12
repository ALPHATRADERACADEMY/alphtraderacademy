import { createFileRoute } from "@tanstack/react-router";

import { goldButton } from "@/components/site/buttons";
import { PageHero } from "@/components/site/page-hero";
import { RiskNotice } from "@/components/site/risk-notice";
import { VipSubNav } from "@/components/site/vip-sub-nav";
import { WhatsappLink } from "@/components/site/whatsapp-link";
import { siteConfig } from "@/lib/site-config";
import { toFaDigits } from "@/lib/site-rules";

export const Route = createFileRoute("/vip-course/students")({
  head: () => ({
    meta: [
      { title: "تجربه شاگردان آلفا | Alpha Trader Academy" },
      {
        name: "description",
        content: "ویدئو، پیام صوتی و پیام‌های واقعی شاگردان آلفا تریدر آکادمی درباره تجربه‌شان.",
      },
      { property: "og:title", content: "تجربه شاگردان آلفا" },
      { property: "og:description", content: "تجربه‌های واقعی شاگردان آلفا تریدر آکادمی." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StudentsPage,
});

function EmptySlot({ text }: { text: string }) {
  return (
    <p className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-sm leading-7 text-muted-foreground">
      {text}
    </p>
  );
}

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="border-r-4 border-primary pr-3 text-xl font-extrabold leading-9 sm:text-2xl">
      {children}
    </h2>
  );
}

function StudentsPage() {
  const { videos, voices, screenshots } = siteConfig.students;

  return (
    <>
      <PageHero
        eyebrow="دوره پولسازی با ترید VIP"
        title="تجربه شاگردان آلفا"
        subtitle="آنچه در این صفحه می‌بینید و می‌شنوید، پیام‌های واقعی خود شاگردان است."
      />
      <VipSubNav />

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 md:py-16">
        <section>
          <SectionHeading>ویدئوهای شاگردان</SectionHeading>
          {videos.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, index) => (
                <figure
                  key={video.src}
                  className="overflow-hidden rounded-xl border border-border bg-ink shadow-card"
                >
                  <video
                    controls
                    playsInline
                    preload="none"
                    {...(video.poster ? { poster: video.poster } : {})}
                    width={video.width}
                    height={video.height}
                    aria-label={`ویدئوی شاگرد شماره ${toFaDigits(index + 1)}`}
                    className="aspect-9/16 w-full object-cover"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptySlot text="ویدئوهای شاگردان به‌زودی در اینجا قرار می‌گیرد." />
            </div>
          )}
        </section>

        <section>
          <SectionHeading>پیام‌های صوتی شاگردان</SectionHeading>
          {voices.length > 0 ? (
            <div className="mt-6 grid gap-4">
              {voices.map((voice, index) => (
                <div
                  key={voice.src}
                  className="rounded-xl border border-border bg-card p-5 shadow-card"
                >
                  <p className="mb-3 text-sm font-bold">
                    پیام صوتی شاگرد شماره {toFaDigits(index + 1)}
                  </p>
                  <audio controls preload="none" className="w-full">
                    <source src={voice.src} type="audio/mpeg" />
                  </audio>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptySlot text="پیام‌های صوتی شاگردان به‌زودی در اینجا قرار می‌گیرد." />
            </div>
          )}
        </section>

        <section>
          <SectionHeading>تصاویر و اسکرین‌شات نظرات</SectionHeading>
          {screenshots.length > 0 ? (
            <div className="mt-6 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {screenshots.map((image) => (
                <figure
                  key={image.src}
                  className="overflow-hidden rounded-xl border border-border bg-card shadow-card"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    width={image.width}
                    height={image.height}
                    className="h-auto w-full"
                  />
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <EmptySlot text="تصاویر نظرات شاگردان به‌زودی در اینجا قرار می‌گیرد." />
            </div>
          )}
        </section>

        <p className="text-center text-sm leading-7 text-muted-foreground">
          این پیام‌ها نظر و تجربه شخصی شاگردان است و به معنای تضمین نتیجه مشابه برای دیگران نیست.
        </p>

        <div className="text-center">
          <WhatsappLink purpose="signup" className={goldButton}>
            ثبت‌نام همین حالا
          </WhatsappLink>
        </div>
        <RiskNotice />
      </div>
    </>
  );
}
