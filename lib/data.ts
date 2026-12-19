export const images = {
  heroMain: "/images/hero-main.jpg",
  heroSecondary: "/images/hero-secondary.jpg",
  aboutMain: "/images/about-main.jpg",
  aboutSecondary: "/images/about-secondary.jpg",
  news: [
    "/images/news-featured.jpg",
    "/images/news-2.jpg",
    "/images/news-3.jpg",
    "/images/news-4.jpg",
  ],
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
    "/images/gallery-7.jpg",
    "/images/gallery-8.jpg",
  ],
  events: ["/images/event-1.jpg", "/images/event-2.jpg", "/images/event-3.jpg"],
  achievement: "/images/achievement.jpg",
  teacherPhotos: [
    "/images/teachers/teacher-1.jpg",
    "/images/teachers/teacher-2.jpg",
    "/images/teachers/teacher-3.jpg",
    "/images/teachers/teacher-4.jpg",
  ],
} as const;

export const navItems = [
  { id: "home", key: "home", href: "/" },
  { id: "about", key: "about", href: "/about" },
  { id: "news", key: "news", href: "/news" },
  { id: "teachers", key: "teachers", href: "/teachers" },
  { id: "achievements", key: "achievements", href: "/achievements" },
  { id: "gallery", key: "gallery", href: "/gallery" },
  { id: "events", key: "events", href: "/events" },
  { id: "contact", key: "contact", href: "/contact" },
] as const;

export type NavKey = (typeof navItems)[number]["key"];

export const socials = [
  { name: "Telegram", href: "https://t.me/", icon: "send" },
  { name: "Instagram", href: "https://instagram.com/", icon: "instagram" },
  { name: "YouTube", href: "https://youtube.com/", icon: "youtube" },
  { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
] as const;
