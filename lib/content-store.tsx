"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { dictionaries, useI18n } from "@/lib/i18n";
import { images, socials } from "@/lib/data";

export interface MediaItem {
  type: "image" | "video";
  src: string;
}

export interface NewsRecord {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  media: MediaItem[];
  published: boolean;
}

export interface TeacherRecord {
  id: string;
  name: string;
  subject: string;
  role: string;
  initials: string;
  quote: string;
  experience: string;
  photo: string;
  works: string[];
}

export interface EventRecord {
  id: string;
  day: string;
  month: string;
  title: string;
  text: string;
  location: string;
  time: string;
  tag: string;
  image: string;
  media: MediaItem[];
}

export interface GalleryRecord {
  id: string;
  title: string;
  album: string;
  alt: string;
  image: string;
}

export interface StatRecord {
  id: string;
  value: number;
  suffix: string;
  label: string;
  text: string;
}

export interface AchievementRecord {
  id: string;
  category: string;
  year: string;
  title: string;
  text: string;
  meta: string;
}

export interface SiteSettings {
  schoolName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  telegram: string;
  instagram: string;
  youtube: string;
  facebook: string;
}

export interface ActivityRecord {
  id: string;
  type: "create" | "update" | "delete" | "bulk" | "settings" | "import" | "reset";
  message: string;
  at: string;
}

export interface ManagedContent {
  news: NewsRecord[];
  teachers: TeacherRecord[];
  events: EventRecord[];
  gallery: GalleryRecord[];
  stats: StatRecord[];
  achievements: AchievementRecord[];
  settings: SiteSettings;
}

export type CollectionKey =
  | "news"
  | "teachers"
  | "events"
  | "gallery"
  | "stats"
  | "achievements";

export type CollectionItemMap = {
  news: NewsRecord;
  teachers: TeacherRecord;
  events: EventRecord;
  gallery: GalleryRecord;
  stats: StatRecord;
  achievements: AchievementRecord;
};

const STORAGE_KEY = "school6-content-v2";
const ACTIVITY_KEY = "school6-admin-activity-v1";
const galleryOrder = [1, 0, 2, 3, 4, 5, 6, 7];

const uz = dictionaries.uz;

export const seedContent: ManagedContent = {
  news: uz.news.items.map((item, i) => ({
    id: `news-${i + 1}`,
    ...item,
    image: images.news[i] ?? images.news[0],
    media: [
      { type: "image", src: images.gallery[(i * 2) % images.gallery.length] },
      { type: "image", src: images.news[i] ?? images.news[0] },
    ],
    published: true,
  })),
  teachers: uz.teachers.items.map((item, i) => ({
    id: `teacher-${i + 1}`,
    ...item,
    photo: images.teacherPhotos[i % images.teacherPhotos.length],
    works: defaultWorks(i),
  })),
  events: uz.events.items.map((item, i) => ({
    id: `event-${i + 1}`,
    ...item,
    image: images.events[i] ?? images.events[0],
    media: [
      { type: "image", src: images.events[i] ?? images.events[0] },
      { type: "image", src: images.gallery[(i * 3 + 2) % images.gallery.length] },
    ],
  })),
  gallery: uz.gallery.items.map((item, i) => ({
    id: `gallery-${i + 1}`,
    ...item,
    image: images.gallery[galleryOrder[i] ?? i],
  })),
  stats: uz.stats.items.map((item, i) => ({
    id: `stat-${i + 1}`,
    ...item,
  })),
  achievements: uz.achievements.items.map((item, i) => ({
    id: `achievement-${i + 1}`,
    ...item,
  })),
  settings: {
    schoolName: "6-sonli maktab",
    tagline: uz.footer.tagline,
    address: uz.contact.address,
    phone: uz.contact.phone,
    email: uz.contact.email,
    hours: uz.contact.hours,
    telegram: socials[0].href,
    instagram: socials[1].href,
    youtube: socials[2].href,
    facebook: socials[3].href,
  },
};

export function newId(prefix = "item") {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}`;
}

function defaultWorks(index: number): string[] {
  const g = images.gallery;
  return [g[(index * 2) % g.length], g[(index * 2 + 1) % g.length]];
}

function normalizeTeacher(teacher: TeacherRecord, index: number): TeacherRecord {
  return {
    ...teacher,
    photo:
      typeof teacher.photo === "string" && teacher.photo
        ? teacher.photo
        : images.teacherPhotos[index % images.teacherPhotos.length],
    works: Array.isArray(teacher.works)
      ? teacher.works.filter((src) => typeof src === "string" && src)
      : defaultWorks(index),
  };
}

function cloneSeed(): ManagedContent {
  return JSON.parse(JSON.stringify(seedContent)) as ManagedContent;
}

function saveToStorage(next: ManagedContent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage may be full or blocked */
  }
}

function upsert<T extends { id: string }>(list: T[], item: T) {
  const index = list.findIndex((entry) => entry.id === item.id);
  if (index === -1) return [item, ...list];
  const next = [...list];
  next[index] = item;
  return next;
}

export function normalizeMedia(
  raw: unknown,
  cover: string,
): MediaItem[] {
  if (Array.isArray(raw)) {
    const items = raw.filter(
      (entry): entry is MediaItem =>
        !!entry &&
        typeof entry === "object" &&
        ((entry as MediaItem).type === "image" ||
          (entry as MediaItem).type === "video") &&
        typeof (entry as MediaItem).src === "string" &&
        (entry as MediaItem).src.length > 0,
    );
    if (items.length > 0) return items;
  }
  return cover ? [{ type: "image", src: cover }] : [];
}

function normalizeNews(item: NewsRecord): NewsRecord {
  return { ...item, media: normalizeMedia(item.media, item.image) };
}

function normalizeEvent(item: EventRecord): EventRecord {
  return { ...item, media: normalizeMedia(item.media, item.image) };
}

function mergeContent(parsed: Partial<ManagedContent> | null): ManagedContent {
  const seed = cloneSeed();
  if (!parsed || typeof parsed !== "object") return seed;
  return {
    news: Array.isArray(parsed.news) ? parsed.news.map(normalizeNews) : seed.news,
    teachers: Array.isArray(parsed.teachers)
      ? parsed.teachers.map(normalizeTeacher)
      : seed.teachers,
    events: Array.isArray(parsed.events)
      ? parsed.events.map(normalizeEvent)
      : seed.events,
    gallery: Array.isArray(parsed.gallery) ? parsed.gallery : seed.gallery,
    stats: Array.isArray(parsed.stats) ? parsed.stats : seed.stats,
    achievements: Array.isArray(parsed.achievements)
      ? parsed.achievements
      : seed.achievements,
    settings: { ...seed.settings, ...(parsed.settings ?? {}) },
  };
}

const COLLECTION_LABELS: Record<CollectionKey, string> = {
  news: "Yangilik",
  teachers: "O‘qituvchi",
  events: "Tadbir",
  gallery: "Rasm",
  stats: "Ko‘rsatkich",
  achievements: "Yutuq",
};

function itemLabel(kind: CollectionKey, item: unknown) {
  const record = item as Record<string, unknown>;
  if (kind === "teachers") return String(record.name ?? "");
  if (kind === "stats") {
    return `${record.label ?? ""} (${record.value ?? ""}${record.suffix ?? ""})`;
  }
  return String(record.title ?? record.name ?? record.label ?? "");
}

const ACTIVITY_TYPES: ActivityRecord["type"][] = [
  "create",
  "update",
  "delete",
  "bulk",
  "settings",
  "import",
  "reset",
];

function readActivity(): ActivityRecord[] {
  try {
    const raw = window.localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((entry): entry is ActivityRecord => {
        if (!entry || typeof entry !== "object") return false;
        const record = entry as Partial<ActivityRecord>;
        return (
          typeof record.id === "string" &&
          typeof record.message === "string" &&
          typeof record.at === "string" &&
          typeof record.type === "string" &&
          ACTIVITY_TYPES.includes(record.type as ActivityRecord["type"])
        );
      })
      .slice(0, 40);
  } catch {
    return [];
  }
}

function saveActivity(list: ActivityRecord[]) {
  try {
    window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(list.slice(0, 40)));
  } catch {
    /* ignore */
  }
}

interface ContentContextValue {
  content: ManagedContent;
  hydrated: boolean;
  activity: ActivityRecord[];
  saveItem: <K extends CollectionKey>(kind: K, item: CollectionItemMap[K]) => void;
  saveMany: <K extends CollectionKey>(kind: K, items: CollectionItemMap[K][]) => void;
  removeItem: (kind: CollectionKey, id: string) => void;
  removeMany: (kind: CollectionKey, ids: string[]) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  replaceAll: (next: ManagedContent) => void;
  resetContent: () => void;
  clearActivity: () => void;
  exportContent: () => string;
  importContent: (raw: string) => { ok: boolean; error?: string };
}

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<ManagedContent>(seedContent);
  const [activity, setActivity] = useState<ActivityRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setContent(mergeContent(JSON.parse(raw) as Partial<ManagedContent>));
    } catch {
      /* broken storage — keep the seed */
    }
    setActivity(readActivity());
    setHydrated(true);
  }, []);

  const persist = useCallback((next: ManagedContent) => {
    setContent(next);
    saveToStorage(next);
  }, []);

  const logActivity = useCallback(
    (type: ActivityRecord["type"], message: string) => {
      setActivity((prev) => {
        const entry: ActivityRecord = {
          id: newId("act"),
          type,
          message,
          at: new Date().toISOString(),
        };
        const next = [entry, ...prev].slice(0, 40);
        saveActivity(next);
        return next;
      });
    },
    [],
  );

  const saveItem = useCallback(
    <K extends CollectionKey>(kind: K, item: CollectionItemMap[K]) => {
      const exists = (content[kind] as { id: string }[]).some(
        (entry) => entry.id === item.id,
      );
      setContent((prev) => {
        const list = prev[kind] as CollectionItemMap[K][];
        const next = {
          ...prev,
          [kind]: upsert(list, item),
        } as unknown as ManagedContent;
        saveToStorage(next);
        return next;
      });
      logActivity(
        exists ? "update" : "create",
        `${COLLECTION_LABELS[kind]} ${exists ? "yangilandi" : "qo‘shildi"}: “${itemLabel(kind, item)}”`,
      );
    },
    [content, logActivity],
  );

  const saveMany = useCallback(
    <K extends CollectionKey>(kind: K, items: CollectionItemMap[K][]) => {
      if (items.length === 0) return;
      setContent((prev) => {
        let list = [...(prev[kind] as CollectionItemMap[K][])];
        for (const item of items) list = upsert(list, item);
        const next = {
          ...prev,
          [kind]: list,
        } as unknown as ManagedContent;
        saveToStorage(next);
        return next;
      });
      logActivity(
        "bulk",
        `${items.length} ta ${COLLECTION_LABELS[kind].toLowerCase()} ommaviy saqlandi`,
      );
    },
    [logActivity],
  );

  const removeItem = useCallback(
    (kind: CollectionKey, id: string) => {
      const target = (content[kind] as { id: string }[]).find(
        (entry) => entry.id === id,
      );
      setContent((prev) => {
        const list = prev[kind] as { id: string }[];
        const next = {
          ...prev,
          [kind]: list.filter((entry) => entry.id !== id),
        } as unknown as ManagedContent;
        saveToStorage(next);
        return next;
      });
      logActivity(
        "delete",
        `${COLLECTION_LABELS[kind]} o‘chirildi${target ? `: “${itemLabel(kind, target)}”` : ""}`,
      );
    },
    [content, logActivity],
  );

  const removeMany = useCallback(
    (kind: CollectionKey, ids: string[]) => {
      if (ids.length === 0) return;
      setContent((prev) => {
        const list = prev[kind] as { id: string }[];
        const next = {
          ...prev,
          [kind]: list.filter((entry) => !ids.includes(entry.id)),
        } as unknown as ManagedContent;
        saveToStorage(next);
        return next;
      });
      logActivity(
        "delete",
        `${ids.length} ta ${COLLECTION_LABELS[kind].toLowerCase()} o‘chirildi`,
      );
    },
    [logActivity],
  );

  const updateSettings = useCallback(
    (patch: Partial<SiteSettings>) => {
      setContent((prev) => {
        const next = { ...prev, settings: { ...prev.settings, ...patch } };
        saveToStorage(next);
        return next;
      });
      logActivity("settings", "Sayt sozlamalari yangilandi");
    },
    [logActivity],
  );

  const replaceAll = useCallback(
    (next: ManagedContent) => {
      persist(mergeContent(next));
    },
    [persist],
  );

  const resetContent = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setContent(cloneSeed());
    logActivity("reset", "Kontent demo holatga qaytarildi");
  }, [logActivity]);

  const clearActivity = useCallback(() => {
    setActivity([]);
    saveActivity([]);
  }, []);

  const exportContent = useCallback(() => JSON.stringify(content, null, 2), [content]);

  const importContent = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(raw) as Partial<ManagedContent>;
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          return { ok: false, error: "Fayl formati noto‘g‘ri: JSON obyekt bo‘lishi kerak." };
        }
        if (
          !Array.isArray(parsed.news) &&
          !Array.isArray(parsed.teachers) &&
          !Array.isArray(parsed.events) &&
          !Array.isArray(parsed.gallery) &&
          !Array.isArray(parsed.stats) &&
          !Array.isArray(parsed.achievements) &&
          !parsed.settings
        ) {
          return { ok: false, error: "Faylda tanish bo‘limlar topilmadi." };
        }
        persist(mergeContent(parsed));
        logActivity("import", "Kontent JSON fayldan import qilindi");
        return { ok: true };
      } catch {
        return { ok: false, error: "JSON o‘qilmadi. Faylni tekshiring." };
      }
    },
    [logActivity, persist],
  );

  const value = useMemo<ContentContextValue>(
    () => ({
      content,
      hydrated,
      activity,
      saveItem,
      saveMany,
      removeItem,
      removeMany,
      updateSettings,
      replaceAll,
      resetContent,
      clearActivity,
      exportContent,
      importContent,
    }),
    [
      content,
      hydrated,
      activity,
      saveItem,
      saveMany,
      removeItem,
      removeMany,
      updateSettings,
      replaceAll,
      resetContent,
      clearActivity,
      exportContent,
      importContent,
    ],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContentStore() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContentStore must be used inside ContentProvider");
  return ctx;
}

/**
 * Read-side adapter for the public site. The admin panel edits the Uzbek
 * content; the other three locales keep their curated demo translations,
 * while contact details and social links are shared across every locale.
 */
export function useSiteContent() {
  const { locale, t } = useI18n();
  const { content } = useContentStore();

  return useMemo(() => {
    if (locale === "uz") {
      return {
        news: content.news.filter((item) => item.published),
        teachers: content.teachers,
        events: content.events,
        gallery: content.gallery,
        stats: content.stats,
        achievements: content.achievements,
        settings: content.settings,
      };
    }
    return {
      news: t.news.items.map((item, i) => ({
        id: `news-${i + 1}`,
        ...item,
        image: images.news[i] ?? images.news[0],
        media: normalizeMedia(undefined, images.news[i] ?? images.news[0]),
        published: true,
      })),
      teachers: t.teachers.items.map((item, i) => ({
        id: `teacher-${i + 1}`,
        ...item,
        photo: images.teacherPhotos[i % images.teacherPhotos.length],
        works: defaultWorks(i),
      })),
      events: t.events.items.map((item, i) => ({
        id: `event-${i + 1}`,
        ...item,
        image: images.events[i] ?? images.events[0],
        media: normalizeMedia(undefined, images.events[i] ?? images.events[0]),
      })),
      gallery: t.gallery.items.map((item, i) => ({
        id: `gallery-${i + 1}`,
        ...item,
        image: images.gallery[galleryOrder[i] ?? i],
      })),
      stats: t.stats.items.map((item, i) => ({ id: `stat-${i + 1}`, ...item })),
      achievements: t.achievements.items.map((item, i) => ({
        id: `achievement-${i + 1}`,
        ...item,
      })),
      settings: content.settings,
    };
  }, [content, locale, t]);
}
