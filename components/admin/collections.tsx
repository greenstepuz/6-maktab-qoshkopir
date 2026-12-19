"use client";

import {
  useContentStore,
  type AchievementRecord,
  type EventRecord,
  type GalleryRecord,
  type NewsRecord,
  type StatRecord,
  type TeacherRecord,
} from "@/lib/content-store";
import { CollectionView, type CollectionConfig } from "./collection-view";

const newsConfig: CollectionConfig<NewsRecord> = {
  kind: "news",
  title: "Yangiliklar",
  description:
    "Maktab yangiliklari, e’lonlar va voqealarni boshqaring. Qoralama sifatida saqlangan materiallar saytda ko‘rinmaydi.",
  singular: "Yangilik",
  searchPlaceholder: "Sarlavha, kategoriya yoki matn bo‘yicha qidirish...",
  fields: [
    { key: "title", label: "Sarlavha", required: true, wide: true, placeholder: "Yangilik sarlavhasi" },
    { key: "category", label: "Kategoriya", placeholder: "Fan, Sport, Ijod, Hayot..." },
    { key: "date", label: "Sana", placeholder: "12-dekabr, 2026" },
    { key: "readTime", label: "O‘qish vaqti", placeholder: "4 daqiqa" },
    {
      key: "excerpt",
      label: "Qisqa matn",
      type: "textarea",
      required: true,
      placeholder: "Yangilik haqida 1–3 jumla",
    },
    { key: "image", label: "Muqova rasmi", type: "image", wide: true },
    {
      key: "media",
      label: "Rasm va videolar",
      type: "media",
      wide: true,
      hint: "Postga bir nechta rasm va video qo‘shing — saytda galereya bo‘lib chiqadi (video uchun .mp4 havolasini yozing yoki rasm tanlang).",
    },
    {
      key: "published",
      label: "Saytda chop etish",
      type: "toggle",
      wide: true,
      hint: "O‘chirilganda qoralama sifatida saqlanadi va saytda ko‘rinmaydi",
    },
  ],
  primary: (item) => item.title,
  secondary: (item) => `${item.category} · ${item.excerpt}`,
  meta: (item) => `${item.date} · ${item.readTime}`,
  image: (item) => item.image,
  status: (item) => item.published,
  searchText: (item) => `${item.title} ${item.category} ${item.excerpt}`,
};

const teachersConfig: CollectionConfig<TeacherRecord> = {
  kind: "teachers",
  title: "O‘qituvchilar",
  description:
    "O‘qituvchilar kartochkalari: profil rasmi va o‘z ishlaridan lavhalarni (dars, to‘garak, musobaqa fotolari) qo‘shing — ular o‘qituvchi sahifasida chiqadi.",
  singular: "O‘qituvchi",
  searchPlaceholder: "Ism, fan yoki lavozim bo‘yicha qidirish...",
  fields: [
    { key: "name", label: "Ism va familiya", required: true, wide: true, placeholder: "Aziza Karimova" },
    { key: "subject", label: "Fan", required: true, placeholder: "Matematika" },
    { key: "role", label: "Lavozim", placeholder: "Oliy toifali o‘qituvchi" },
    { key: "experience", label: "Tajriba", placeholder: "12 yillik tajriba" },
    { key: "initials", label: "Bosh harflar", required: true, placeholder: "AK", hint: "Rasm bo‘lmasa chiqadigan monogramma" },
    {
      key: "photo",
      label: "Profil rasmi",
      type: "image",
      wide: true,
      hint: "Kartochkadagi asosiy portret/demo foto",
    },
    {
      key: "works",
      label: "Ish rasmlari",
      type: "images",
      wide: true,
      hint: "O‘qituvchining ish jarayonidan bir nechta rasm — saytda kichik galereya bo‘lib chiqadi. Bosilsa kattalashadi.",
    },
    {
      key: "quote",
      label: "Iqtibos",
      type: "textarea",
      placeholder: "O‘qituvchining qisqa fikri",
    },
  ],
  primary: (item) => item.name,
  secondary: (item) => `${item.subject} · ${item.role}`,
  meta: (item) => item.experience,
  image: (item) => item.photo,
  searchText: (item) => `${item.name} ${item.subject} ${item.role}`,
};

const achievementsConfig: CollectionConfig<AchievementRecord> = {
  kind: "achievements",
  title: "Yutuqlar",
  description:
    "O‘quvchilarning fan olimpiadalari, sport va ijodiy tanlovlardagi natijalari. Yangi kategoriya nomi kiritilsa, saytda avtomatik yangi tab ochiladi.",
  singular: "Yutuq",
  searchPlaceholder: "Sarlavha, kategoriya yoki yil bo‘yicha qidirish...",
  fields: [
    {
      key: "title",
      label: "Sarlavha",
      required: true,
      wide: true,
      placeholder: "Matematika olimpiadasi — tuman bosqichi",
    },
    {
      key: "category",
      label: "Kategoriya",
      required: true,
      placeholder: "Fan olimpiadalari",
      hint: "Fan olimpiadalari, Sport, Ijodiy tanlovlar yoki yangi nom",
    },
    { key: "year", label: "Yil", placeholder: "2026" },
    { key: "meta", label: "Qo‘shimcha ma’lumot", placeholder: "Tuman bosqichi · 2026" },
    {
      key: "text",
      label: "Tavsif",
      type: "textarea",
      placeholder: "Yutuq haqida qisqacha ma’lumot",
    },
  ],
  primary: (item) => item.title,
  secondary: (item) => `${item.category} · ${item.year}`,
  meta: (item) => item.meta,
  searchText: (item) => `${item.title} ${item.category} ${item.year} ${item.meta} ${item.text}`,
};

const eventsConfig: CollectionConfig<EventRecord> = {
  kind: "events",
  title: "Tadbirlar",
  description:
    "Taqvimdagi tadbirlar, ochiq eshiklar kunlari va maktab voqealari. Ular saytdagi tadbirlar sahifasida ko‘rinadi.",
  singular: "Tadbir",
  searchPlaceholder: "Tadbir nomi, joyi yoki tegi bo‘yicha qidirish...",
  fields: [
    { key: "title", label: "Tadbir nomi", required: true, wide: true, placeholder: "Ochiq eshiklar kuni" },
    { key: "day", label: "Kun", required: true, placeholder: "18" },
    { key: "month", label: "Oy", required: true, placeholder: "Dekabr" },
    { key: "time", label: "Vaqt", placeholder: "10:00 – 13:00" },
    { key: "location", label: "Joy", placeholder: "Aktlar zali" },
    { key: "tag", label: "Teg", placeholder: "Qabul" },
    { key: "text", label: "Tavsif", type: "textarea", placeholder: "Tadbir haqida qisqacha" },
    { key: "image", label: "Muqova rasmi", type: "image", wide: true },
    {
      key: "media",
      label: "Rasm va videolar",
      type: "media",
      wide: true,
      hint: "Tadbirga bir nechta rasm va video qo‘shing — saytda galereya bo‘lib chiqadi.",
    },
  ],
  primary: (item) => item.title,
  secondary: (item) => `${item.day} ${item.month} · ${item.time} · ${item.location}`,
  meta: (item) => item.text,
  image: (item) => item.image,
  searchText: (item) => `${item.title} ${item.month} ${item.location} ${item.tag} ${item.text}`,
};

const galleryConfig: CollectionConfig<GalleryRecord> = {
  kind: "gallery",
  title: "Galereya",
  description:
    "Maktab hayotidan demo fotosuratlar. Rasmni almashtirish, sarlavha va albom nomini tahrirlash mumkin.",
  singular: "Rasm",
  searchPlaceholder: "Sarlavha yoki albom bo‘yicha qidirish...",
  fields: [
    { key: "title", label: "Sarlavha", required: true, wide: true, placeholder: "Kutubxonada tinch o‘qish" },
    { key: "album", label: "Albom", required: true, placeholder: "Kampus" },
    { key: "alt", label: "Alt matn", placeholder: "Rasmni tavsiflovchi qisqa matn" },
    { key: "image", label: "Rasm", type: "image", wide: true },
  ],
  primary: (item) => item.title,
  secondary: (item) => item.album,
  meta: (item) => item.alt,
  image: (item) => item.image,
  searchText: (item) => `${item.title} ${item.album} ${item.alt}`,
};

const statsConfig: CollectionConfig<StatRecord> = {
  kind: "stats",
  title: "Statistika",
  description:
    "“Maktab haqida” sahifasidagi “Maktab raqamlarda” ko‘rsatkichlari (demo qiymatlar).",
  singular: "Ko‘rsatkich",
  searchPlaceholder: "Nomi bo‘yicha qidirish...",
  fields: [
    { key: "label", label: "Nomi", required: true, placeholder: "O‘quvchi" },
    { key: "value", label: "Qiymat", type: "number", required: true, hint: "Masalan: 2400" },
    { key: "suffix", label: "Qo‘shimcha belgi", placeholder: "+" },
    { key: "text", label: "Izoh", type: "textarea", placeholder: "Qisqa izoh" },
  ],
  primary: (item) => `${item.value}${item.suffix} — ${item.label}`,
  secondary: (item) => item.text,
  meta: (item) => item.label,
  searchText: (item) => `${item.label} ${item.text} ${item.value}`,
};

export function NewsView() {
  const { content, saveItem, saveMany, removeItem, removeMany } = useContentStore();
  return (
    <CollectionView
      config={newsConfig}
      items={content.news}
      onSave={(item) => saveItem("news", item)}
      onSaveMany={(items) => saveMany("news", items)}
      onRemove={(id) => removeItem("news", id)}
      onRemoveMany={(ids) => removeMany("news", ids)}
    />
  );
}

export function TeachersView() {
  const { content, saveItem, saveMany, removeItem, removeMany } = useContentStore();
  return (
    <CollectionView
      config={teachersConfig}
      items={content.teachers}
      onSave={(item) => saveItem("teachers", item)}
      onSaveMany={(items) => saveMany("teachers", items)}
      onRemove={(id) => removeItem("teachers", id)}
      onRemoveMany={(ids) => removeMany("teachers", ids)}
    />
  );
}

export function AchievementsView() {
  const { content, saveItem, saveMany, removeItem, removeMany } = useContentStore();
  return (
    <CollectionView
      config={achievementsConfig}
      items={content.achievements}
      onSave={(item) => saveItem("achievements", item)}
      onSaveMany={(items) => saveMany("achievements", items)}
      onRemove={(id) => removeItem("achievements", id)}
      onRemoveMany={(ids) => removeMany("achievements", ids)}
    />
  );
}

export function EventsView() {
  const { content, saveItem, saveMany, removeItem, removeMany } = useContentStore();
  return (
    <CollectionView
      config={eventsConfig}
      items={content.events}
      onSave={(item) => saveItem("events", item)}
      onSaveMany={(items) => saveMany("events", items)}
      onRemove={(id) => removeItem("events", id)}
      onRemoveMany={(ids) => removeMany("events", ids)}
    />
  );
}

export function GalleryView() {
  const { content, saveItem, saveMany, removeItem, removeMany } = useContentStore();
  return (
    <CollectionView
      config={galleryConfig}
      items={content.gallery}
      onSave={(item) => saveItem("gallery", item)}
      onSaveMany={(items) => saveMany("gallery", items)}
      onRemove={(id) => removeItem("gallery", id)}
      onRemoveMany={(ids) => removeMany("gallery", ids)}
    />
  );
}

export function StatsView() {
  const { content, saveItem, saveMany, removeItem, removeMany } = useContentStore();
  return (
    <CollectionView
      config={statsConfig}
      items={content.stats}
      onSave={(item) => saveItem("stats", item)}
      onSaveMany={(items) => saveMany("stats", items)}
      onRemove={(id) => removeItem("stats", id)}
      onRemoveMany={(ids) => removeMany("stats", ids)}
    />
  );
}
