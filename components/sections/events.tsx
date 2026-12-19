"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { PageHeader, DemoNote, EmptyState } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { MediaGallery } from "@/components/ui/media-gallery";

export function Events() {
  const { t } = useI18n();
  const { events } = useSiteContent();

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <PageHeader
        label={t.events.label}
        title={t.events.title}
        accent={t.events.accent}
        lead={t.events.lead}
      >
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-lg border border-[#dbe3f0] bg-white px-4 py-2.5 text-[0.78rem] font-semibold text-ink transition-colors hover:border-royal/40 hover:text-royal"
        >
          <CalendarDays className="h-4 w-4 text-royal" aria-hidden="true" />
          {t.events.all}
        </Link>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        {events.length === 0 ? (
          <EmptyState>{t.common.noData}</EmptyState>
        ) : (
          <Reveal><div className="flex flex-col gap-4">
            {events.map((event) => (
              <article
                key={event.id}
                className="grid gap-5 rounded-xl border border-[#e2e8f3] bg-white p-5 sm:grid-cols-[96px_1fr_200px] sm:items-center sm:p-6"
              >
                <div className="flex items-center gap-4 sm:flex-col sm:items-start sm:gap-2">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-royal/[0.08] text-royal">
                    <span className="font-display text-[1.35rem] font-bold leading-none">
                      {event.day}
                    </span>
                    <span className="mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.06em]">
                      {event.month}
                    </span>
                  </div>
                  <span className="rounded-md border border-[#dbe3f0] px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.06em] text-slate-ink">
                    {event.tag}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.72rem] text-slate-ink">
                    <span className="flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                      {event.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {event.location}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.02em] text-ink sm:text-[1.35rem]">
                    {event.title}
                  </h2>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-slate-ink">
                    {event.text}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-3 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-royal hover:underline"
                  >
                    {t.events.register}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="hidden sm:block">
                  <MediaGallery
                    media={event.media}
                    fallbackImage={event.image}
                    title={event.title}
                    showThumbs
                    aspectClass="aspect-[4/3] rounded-lg"
                    sizes="200px"
                  />
                </div>
              </article>
            ))}
          </div></Reveal>
        )}

        <DemoNote>{t.footer.demoNote}</DemoNote>
      </div>
    </section>
  );
}
