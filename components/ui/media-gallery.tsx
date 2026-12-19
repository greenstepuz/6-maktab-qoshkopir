"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { MediaItem } from "@/lib/content-store";

interface MediaGalleryProps {
  media: MediaItem[];
  fallbackImage: string;
  title: string;
  showThumbs?: boolean;
  aspectClass?: string;
  sizes?: string;
  priority?: boolean;
}

/** Shows one media item at a time (image or video) with arrows + thumbnails. */
export function MediaGallery({
  media,
  fallbackImage,
  title,
  showThumbs = false,
  aspectClass = "aspect-[16/10]",
  sizes = "(max-width: 640px) 92vw, (max-width: 1280px) 46vw, 31vw",
  priority = false,
}: MediaGalleryProps) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const items =
    media.length > 0 ? media : fallbackImage ? [{ type: "image" as const, src: fallbackImage }] : [];
  if (items.length === 0) return null;

  const safeIndex = index < items.length ? index : 0;
  const current = items[safeIndex];
  const poster =
    items.find((item) => item.type === "image")?.src ?? fallbackImage ?? undefined;

  const step = (dir: number) =>
    setIndex((currentIndex) => (currentIndex + dir + items.length) % items.length);

  const navButtonClass =
    "flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition-colors hover:bg-black/65";

  return (
    <div className="flex w-full flex-col gap-2">
      <div className={`group relative w-full overflow-hidden bg-[#e8eef8] ${aspectClass}`}>
        {current.type === "video" ? (
          <video
            key={current.src}
            src={current.src}
            poster={poster}
            controls
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
            aria-label={title}
          />
        ) : (
          <Image
            key={current.src}
            src={current.src}
            alt={title}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
          />
        )}

        {current.type === "video" && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur">
            <Play className="h-3 w-3" aria-hidden="true" />
            Video
          </span>
        )}

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label={t.common.prev}
              className={`${navButtonClass} absolute left-2 top-1/2 -translate-y-1/2`}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label={t.common.next}
              className={`${navButtonClass} absolute right-2 top-1/2 -translate-y-1/2`}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
            <span className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[0.65rem] text-white">
              {safeIndex + 1} / {items.length}
            </span>
          </>
        )}
      </div>

      {showThumbs && items.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => (
            <button
              key={`${item.src}-${i}`}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${title} — ${i + 1}`}
              aria-pressed={i === safeIndex}
              className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-[#e8eef8] transition-all ${
                i === safeIndex
                  ? "ring-2 ring-royal ring-offset-1"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              {item.type === "video" ? (
                <>
                  <video
                    src={item.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                    <Play className="h-4 w-4" aria-hidden="true" />
                  </span>
                </>
              ) : (
                <Image src={item.src} alt="" fill sizes="80px" className="object-cover" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
