"use client";

import { Clock3 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { PageHeader, DemoNote, EmptyState } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { MediaGallery } from "@/components/ui/media-gallery";

export function News() {
  const { t } = useI18n();
  const { news } = useSiteContent();
  const [featured, ...rest] = news;

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <PageHeader
        label={t.news.label}
        title={t.news.title}
        accent={t.news.accent}
        lead={t.news.lead}
      />

      <div className="shell py-8 sm:py-10">
        {featured ? (
          <>
            <Reveal><article className="grid overflow-hidden rounded-xl border border-[#e2e8f3] bg-white lg:grid-cols-2">
              <div className="bg-[#e8eef8]">
                <MediaGallery
                  media={featured.media}
                  fallbackImage={featured.image}
                  title={featured.title}
                  showThumbs
                  priority
                  aspectClass="aspect-[16/10]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-[0.68rem] uppercase tracking-[0.1em] text-slate-ink">
                  <span className="rounded-md bg-royal/[0.08] px-2 py-1 font-semibold text-royal">
                    {featured.category}
                  </span>
                  <span>{t.news.featuredLabel}</span>
                </div>
                <h2 className="mt-4 font-display text-[1.45rem] font-bold leading-snug tracking-[-0.03em] text-ink sm:text-[1.8rem]">
                  {featured.title}
                </h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-slate-ink">
                  {featured.excerpt}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-[0.72rem] text-slate-ink">
                  <time>{featured.date}</time>
                  <span className="flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.readTime}
                  </span>
                </div>
              </div>
            </article></Reveal>

            {rest.length > 0 && (
              <Reveal delay={0.1}><div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {rest.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#e2e8f3] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-30px_rgba(7,17,51,0.45)]"
                  >
                    <MediaGallery
                      media={item.media}
                      fallbackImage={item.image}
                      title={item.title}
                      aspectClass="aspect-[16/10]"
                      sizes="(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 31vw"
                    />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center gap-2 text-[0.68rem] text-slate-ink">
                        <span className="rounded-md bg-royal/[0.08] px-2 py-1 font-semibold uppercase tracking-[0.08em] text-royal">
                          {item.category}
                        </span>
                        <time>{item.date}</time>
                      </div>
                      <h2 className="mt-3 font-display text-[1.08rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                        {item.title}
                      </h2>
                      <p className="mt-2 flex-1 text-[0.84rem] leading-relaxed text-slate-ink">
                        {item.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-1.5 text-[0.7rem] text-slate-ink/80">
                        <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.readTime}
                      </div>
                    </div>
                  </article>
                ))}
              </div></Reveal>
            )}
          </>
        ) : (
          <EmptyState>{t.news.empty}</EmptyState>
        )}

        <DemoNote>{t.footer.demoNote}</DemoNote>
      </div>
    </section>
  );
}
