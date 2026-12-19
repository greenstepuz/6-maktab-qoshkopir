import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://school6.example"),
  title: {
    default: "6-sonli umumtaʼlim maktabi — Toşkent",
    template: "%s — 6-sonli maktab",
  },
  description:
    "Toşkent şahridagi 6-sonli davlat umumtaʼlim maktabining rasmiy demo sayti: maktab haqida maʼlumot, yangiliklar, öqituvçilar, tadbirlar va aloqa maʼlumotlari.",
  keywords: [
    "6-sonli maktab",
    "Toşkent maktabi",
    "davlat maktabi",
    "umumtaʼlim maktabi",
  ],
  openGraph: {
    title: "6-sonli umumtaʼlim maktabi — Toşkent",
    description:
      "Toşkent şahridagi 6-sonli davlat umumtaʼlim maktabining rasmiy demo sayti.",
    type: "website",
    locale: "uz_UZ",
    siteName: "6-sonli umumta’lim maktabi",
    images: [{ url: "/images/hero-main.jpg", width: 1600, height: 1067 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "6-sonli umumtaʼlim maktabi — Toşkent",
    description:
      "Maktab haqida maʼlumot, yangiliklar, öqituvçilar va aloqa maʼlumotlari.",
    images: ["/images/hero-main.jpg"],
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="uz"
      className={`${inter.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
