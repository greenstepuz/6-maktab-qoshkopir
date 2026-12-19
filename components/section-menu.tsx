"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useI18n } from "@/lib/i18n";

const LINKS = [
  { key: "about", href: "/about", emoji: "🏫" },
  { key: "news", href: "/news", emoji: "📰" },
  { key: "teachers", href: "/teachers", emoji: "👩‍🏫" },
  { key: "achievements", href: "/achievements", emoji: "🏆" },
  { key: "gallery", href: "/gallery", emoji: "🖼️" },
  { key: "events", href: "/events", emoji: "📅" },
  { key: "contact", href: "/contact", emoji: "📞" },
] as const;

const SPEED = 55; // px per second

/** One set of pills. `focusable=false` renders screen-reader/tab-hidden copies. */
function PillRow({
  pathname,
  nav,
  focusable,
}: {
  pathname: string;
  nav: Record<string, string>;
  focusable: boolean;
}) {
  return (
    <>
      {[0, 1, 2].map((copy) => (
        <span
          key={copy}
          aria-hidden={copy > 0 || !focusable}
          className="flex items-center gap-2.5 pr-2.5 sm:gap-3 sm:pr-3"
        >
          {LINKS.map((item) => {
            const active = pathname.startsWith(item.href);
            const interactive = focusable && copy === 0;
            return (
              <Link
                key={item.key}
                href={item.href}
                draggable={false}
                tabIndex={interactive ? undefined : -1}
                aria-current={interactive && active ? "page" : undefined}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-[0.9rem] font-semibold shadow-[0_10px_22px_-18px_rgba(7,17,51,0.55)] transition-all duration-200 hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-[0.98rem] ${
                  active
                    ? "border-royal bg-royal text-white"
                    : "border-[#dbe3f0] bg-white text-ink hover:border-royal/40 hover:bg-[#f8faff] hover:text-royal"
                }`}
              >
                <span aria-hidden="true" className="text-[1.3rem] leading-none sm:text-[1.45rem]">
                  {item.emoji}
                </span>
                <span>{nav[item.key] as string}</span>
              </Link>
            );
          })}
        </span>
      ))}
    </>
  );
}

/**
 * Section menu pinned under the fixed header. It floats right-to-left on
 * its own and can be steered by hand: grab it with the mouse (or a
 * finger) and drag it back or forward; it pauses while dragging and
 * resumes floating on release.
 */
export function SectionMenu() {
  const { t } = useI18n();
  const pathname = usePathname();
  const nav = t.nav as unknown as Record<string, string>;

  const trackRef = useRef<HTMLDivElement>(null);
  const halfRef = useRef(0);
  const offsetRef = useRef(0);
  const playingRef = useRef(true);
  const draggingRef = useRef<{ startX: number; startOffset: number } | null>(null);
  const suppressClickRef = useRef(false);

  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [playing] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const wrap = useCallback((value: number) => {
    const half = halfRef.current;
    if (!half || half <= 0) return value;
    return ((value % half) + half) % half;
  }, []);

  const applyOffset = useCallback(
    (value: number) => {
      const next = wrap(value);
      offsetRef.current = next;
      setOffset(next);
    },
    [wrap],
  );

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  // Measure one marquee half (the track holds two identical halves).
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      halfRef.current = track.scrollWidth / 2;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [pathname, t]);

  // Auto-float loop (pauses while dragging).
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (playingRef.current && !draggingRef.current) {
        applyOffset(offsetRef.current + dt * SPEED);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [applyOffset]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    draggingRef.current = { startX: e.clientX, startOffset: offsetRef.current };
    suppressClickRef.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = draggingRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 6) suppressClickRef.current = true;
    applyOffset(drag.startOffset - dx);
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = null;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 80);
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (suppressClickRef.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  return (
    <div className="sticky top-[72px] z-40 flex items-center border-b border-[#e2e8f3] bg-white/95 shadow-[0_12px_30px_-24px_rgba(7,17,51,0.5)] backdrop-blur-md">
      <nav
        aria-label={t.footer.navTitle}
        className={`overflow-hidden [touch-action:pan-y] ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div
          ref={trackRef}
          className="flex w-max select-none items-center py-3 will-change-transform"
          style={{ transform: `translate3d(${-offset}px, 0, 0)` }}
        >
          <PillRow pathname={pathname} nav={nav} focusable />
          <PillRow pathname={pathname} nav={nav} focusable={false} />
        </div>
      </nav>
    </div>
  );
}
