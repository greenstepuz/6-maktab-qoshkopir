# 6-sonli umumta’lim maktabi — sayt

Xorazm viloyati Qo‘shkopir tumanidagi 6-sonli davlat umumta’lim maktabi uchun oddiy, rasmiy
uslubdagi sayt. Sayt to‘liq frontend: backend, baza, autentifikatsiya
yoki haqiqiy API yo‘q. Kontent admin panel orqali brauzer xotirasida (`localStorage`) yuritiladi.

## Texnologiyalar

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (CSS-first `@theme` dizayn tokenlari)
- Framer Motion (faqat admin panel va yengil o‘tishlar uchun)
- Lucide ikonkalari
- Ikki til: özbekça (2026‑yilgi yangi lotin alifbosi: ö, ğ, ş, ç) va rus (`lib/i18n.tsx`)

## Sahifa tuzilishi (bir varaq emas)

Sayt endi bitta uzun scroll sahifa emas. Har bir bo‘lim alohida manzilga ega
va faqat tugma/havola orqali ochiladi:

| Manzil | Bo‘lim |
| --- | --- |
| `/` | Bosh sahifa — faqat qisqa taqdimot va bo‘limlar tugmalari |
| `/about` | Maktab haqida (tarix, yo‘nalishlar, raqamlar) |
| `/news` | Yangiliklar |
| `/teachers` | O‘qituvchilar |
| `/achievements` | Yutuqlar (kategoriya tugmalari bilan) |
| `/gallery` | Galereya (lightbox bilan) |
| `/events` | Tadbirlar |
| `/contact` | Aloqa (email orqali murojaat bilan) |
| `/admin` | Boshqaruv paneli |

Header, mobil menyu, bosh sahifadagi tezkor tugmalar va footer havolalari
barcha bo‘limlarga o‘tadi. `/` sahifasida boshqa bo‘limlar mazmuni
ko‘rsatilmaydi. Har bir sahifada yo‘l nomi (breadcrumb), sarlavha va
“Bosh sahifa”ga qaytish mavjud.

## Ishga tushirish

```bash
cd /root/Myprojekt/school6
npm install
npm run dev
```

Brauzerda: **http://localhost:3000**

Agar muhitda Node xotirasi cheklangan bo‘lsa (bu qurilmada global
`NODE_OPTIONS=--max-old-space-size=192` turadi), build uchun:

```bash
NODE_OPTIONS=--max-old-space-size=2560 npm run build
NODE_OPTIONS=--max-old-space-size=2048 npm start
```

Production ko‘rinishi hozir **3006** portda ishga tushirilgan:
**http://localhost:3006**

## Admin panel

Manzil: **http://localhost:3006/admin** (yoki dev rejimida `/admin`).

- Parol login sahifasida ko‘rsatilmaydi (faqat session xotirasida saqlanadi;
  bu shartli himoya, server yo‘q).
- Kirgandan so‘ng qisqa intro va **Boshqaruv** (dashboard) ochiladi.
- Panel bir varaqdan iborat uzun sahifa emas: desktop’da chap sidebar,
  mobil’da pastki tab navigatsiya orqali alohida bo‘limlar almashinadi.
- Bo‘limlar: Boshqaruv, Yangiliklar (qoralama/chop etish, qidiruv, filtr),
  O‘qituvchilar, Tadbirlar, Galereya, Statistika, Sozlamalar (maktab nomi,
  tagline, manzil, telefon, email, ish vaqti, ijtimoiy tarmoqlar),
  Ma’lumotlar (JSON eksport/import, boshlang‘ich holatga tiklash).
- “Yana” sahifasi mobil’da qolgan bo‘limlarni va chiqishni ko‘rsatadi.
- Har bir bo‘limda qo‘shish/tahrirlash/o‘chirish Drawer formalari, tasdiq
  oynalari, toast xabarlar va rasm tanlash (rasm kutubxonasi yoki URL)
  mavjud.
- O‘zgarishlar `localStorage` (`school6-content-v2`) da saqlanadi va saytning
  o‘zbekcha versiyasida darhol ko‘rinadi. Rus tili o‘z tarjimalarini
  saqlaydi; sozlamalardagi aloqa ma’lumotlari barcha tillarda umumiy.
- Saytning footer qismida “Admin panel” havolasi bor.

## Rasmlar manbasi

Barcha fotolar [Pexels](https://www.pexels.com) to‘plamidan olingan.
Litsenziya: Pexels License (bepul foydalanish, atributsiya talab qilinmaydi,
lekin quyida ko‘rsatilgan).

| Fayl | Pexels photo ID |
| --- | --- |
| `hero-main.jpg` | [8617994](https://www.pexels.com/photo/8617994/) |
| `hero-secondary.jpg` | [17144608](https://www.pexels.com/photo/17144608/) |
| `about-main.jpg` | [8926406](https://www.pexels.com/photo/8926406/) |
| `about-secondary.jpg` | [8926885](https://www.pexels.com/photo/8926885/) |
| `news-featured.jpg` | [8471840](https://www.pexels.com/photo/8471840/) |
| `news-2.jpg` | [30945259](https://www.pexels.com/photo/30945259/) |
| `news-3.jpg` | [16301749](https://www.pexels.com/photo/16301749/) |
| `news-4.jpg` | [8926887](https://www.pexels.com/photo/8926887/) |
| `gallery-1.jpg` | [8499572](https://www.pexels.com/photo/8499572/) |
| `gallery-2.jpg` | [8618068](https://www.pexels.com/photo/8618068/) |
| `gallery-3.jpg` | [8471988](https://www.pexels.com/photo/8471988/) |
| `gallery-4.jpg` | [5896802](https://www.pexels.com/photo/5896802/) |
| `gallery-5.jpg` | [10638216](https://www.pexels.com/photo/10638216/) |
| `gallery-6.jpg` | [38772234](https://www.pexels.com/photo/38772234/) |
| `gallery-7.jpg` | [5427861](https://www.pexels.com/photo/5427861/) |
| `gallery-8.jpg` | [17113551](https://www.pexels.com/photo/17113551/) |
| `event-1.jpg` | [8924160](https://www.pexels.com/photo/8924160/) |
| `event-2.jpg` | [35017764](https://www.pexels.com/photo/35017764/) |
| `event-3.jpg` | [35865722](https://www.pexels.com/photo/35865722/) |
| `achievement.jpg` | [38563802](https://www.pexels.com/photo/38563802/) |
| `teachers/teacher-1.jpg` | [774909](https://www.pexels.com/photo/774909/) |
| `teachers/teacher-2.jpg` | [220453](https://www.pexels.com/photo/220453/) |
| `teachers/teacher-3.jpg` | [415829](https://www.pexels.com/photo/415829/) |
| `teachers/teacher-4.jpg` | [614810](https://www.pexels.com/photo/614810/) |

## Cheklovlar

- Sayt statik (frontend-only): kontent brauzer `localStorage` xotirasida saqlanadi — har bir qurilma/brauzerda alohida. Ko‘p qurilmali yagona baza uchun kelajakda backend kerak bo‘ladi.
- Aloqa formasi xabarni email dasturi orqali maktab emailiga yuboradi (mailto).
- Admin panel paroli login sahifasida ko‘rsatilmaydi; u faqat brauzer tomonidagi shartli himoya.

## Tuzilma

```
app/
  layout.tsx             — metadata, shriftlar, global CSS
  (site)/
    layout.tsx           — SiteShell (header, footer, providerlar)
    page.tsx             — bosh sahifa (faqat hero + bo‘limlar tugmalari)
    about/page.tsx       — maktab haqida
    news/page.tsx        — yangiliklar
    teachers/page.tsx    — o‘qituvchilar
    achievements/page.tsx— yutuqlar
    gallery/page.tsx     — galereya
    events/page.tsx      — tadbirlar
    contact/page.tsx     — aloqa
  admin/page.tsx         — admin panel kirish nuqtasi
  globals.css            — dizayn tokenlari va yordamchi sinflar
components/
  sections/              — hero, about, news, teachers, achievements,
                           gallery, events, contact
  admin/                 — admin panel UI, sahifalar, kolleksiyalar
  header.tsx footer.tsx site-shell.tsx scroll-ui.tsx
  ui/                    — logo, page-header, social-icon
lib/
  i18n.tsx               — oʻzbek (yangi alifbo) va rus lug‘atlari, til konteksti
  content-store.tsx      — admin kontent konteksti (localStorage)
  data.ts motion.ts
```
