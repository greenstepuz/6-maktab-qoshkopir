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

export type Locale = "uz" | "ru";

export const LOCALES: { code: Locale; label: string; native: string; short: string }[] = [
  { code: "uz", label: "Özbekcha", native: "Özbekcha", short: "ÖZ" },
  { code: "ru", label: "Русский", native: "Русский", short: "RU" },
];

export interface Content {
  meta: { title: string; description: string };
  nav: {
    home: string;
    about: string;
    news: string;
    teachers: string;
    achievements: string;
    gallery: string;
    events: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
    language: string;
    aboutMenu: { history: string; principal: string; values: string };
  };
  common: {
    demo: string;
    demoShort: string;
    readMore: string;
    viewAll: string;
    learnMore: string;
    scroll: string;
    backToTop: string;
    all: string;
    openMenu: string;
    closeMenu: string;
    next: string;
    prev: string;
    close: string;
    noData: string;
  };
  hero: {
    eyebrow: string;
    titleLines: string[];
    accent: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    badge: string;
    floatingTitle: string;
    floatingText: string;
    mini: { value: string; label: string }[];
    tags: string[];
  };
  about: {
    label: string;
    title: string;
    accent: string;
    lead: string;
    body: string;
    signature: { name: string; role: string };
    quote: string;
    imageCaption: string;
    secondaryCaption: string;
    history: { year: string; text: string }[];
    pillars: { title: string; text: string; tag: string }[];
    valuesLabel: string;
  };
  stats: {
    label: string;
    title: string;
    accent: string;
    note: string;
    items: { value: number; suffix: string; label: string; text: string }[];
  };
  news: {
    label: string;
    title: string;
    accent: string;
    lead: string;
    featuredLabel: string;
    empty: string;
    items: {
      title: string;
      excerpt: string;
      category: string;
      date: string;
      readTime: string;
    }[];
  };
  achievements: {
    label: string;
    title: string;
    accent: string;
    lead: string;
    note: string;
    categories: string[];
    items: {
      category: string;
      year: string;
      title: string;
      text: string;
      meta: string;
    }[];
    certificate: { label: string; title: string; text: string };
  };
  teachers: {
    label: string;
    title: string;
    accent: string;
    lead: string;
    note: string;
    profile: string;
    worksLabel: string;
    items: {
      name: string;
      subject: string;
      role: string;
      initials: string;
      quote: string;
      experience: string;
    }[];
  };
  gallery: {
    label: string;
    title: string;
    accent: string;
    lead: string;
    note: string;
    open: string;
    items: { title: string; album: string; alt: string }[];
  };
  events: {
    label: string;
    title: string;
    accent: string;
    lead: string;
    all: string;
    register: string;
    items: {
      day: string;
      month: string;
      title: string;
      text: string;
      location: string;
      time: string;
      tag: string;
    }[];
  };
  contact: {
    label: string;
    title: string;
    accent: string;
    lead: string;
    addressLabel: string;
    address: string;
    phoneLabel: string;
    phone: string;
    emailLabel: string;
    email: string;
    hoursLabel: string;
    hours: string;
    mapLabel: string;
    mapNote: string;
    formTitle: string;
    formNote: string;
    name: string;
    namePlaceholder: string;
    emailField: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    consent: string;
    submit: string;
    sending: string;
    success: string;
    successNote: string;
    required: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    followTitle: string;
    newsletter: string;
    newsletterNote: string;
    subscribe: string;
    rights: string;
    demoNote: string;
    credits: string;
  };
}

const uz: Content = {
  meta: {
    title: "6-sonli umumta’lim maktabi — Toshkent",
    description:
      "Toshkent shahridagi 6-sonli davlat umumta’lim maktabining rasmiy demo sayti: yangiliklar, o‘qituvchilar, tadbirlar va aloqa ma’lumotlari.",
  },
  nav: {
    home: "Bosh sahifa",
    about: "Maktab haqida",
    news: "Yangiliklar",
    teachers: "O‘qituvchilar",
    achievements: "Yutuqlar",
    gallery: "Galereya",
    events: "Tadbirlar",
    contact: "Aloqa",
    cta: "Aloqa",
    menu: "Menyu",
    close: "Yopish",
    language: "Til",
    aboutMenu: {
      history: "Tarix",
      principal: "Direktor maktubi",
      values: "Ta’lim yo‘nalishlari",
    },
  },
  common: {
    demo: "Demo ma’lumot",
    demoShort: "Demo",
    readMore: "Batafsil",
    viewAll: "Barchasini ko‘rish",
    learnMore: "Ko‘proq bilish",
    scroll: "Pastga suring",
    backToTop: "Yuqoriga",
    all: "Barchasi",
    openMenu: "Menyuni ochish",
    closeMenu: "Menyuni yopish",
    next: "Keyingisi",
    prev: "Oldingisi",
    close: "Yopish",
    noData: "Hozircha ma’lumot kiritilmagan.",
  },
  hero: {
    eyebrow: "Toshkent shahri · Davlat umumta’lim maktabi",
    titleLines: ["6-sonli", "umumta’lim"],
    accent: "maktabi",
    description:
      "Toshkent shahridagi 6-sonli umumta’lim maktabining rasmiy sayti. Bu yerda maktab haqidagi ma’lumotlar, yangiliklar, o‘qituvchilar va aloqa ma’lumotlari bilan tanishishingiz mumkin.",
    ctaPrimary: "Maktab haqida",
    ctaSecondary: "Aloqa ma’lumotlari",
    badge: "1986-yildan buyon",
    floatingTitle: "1986",
    floatingText: "Maktab tashkil etilgan yil",
    mini: [
      { value: "1986", label: "tashkil etilgan yil" },
      { value: "1–11", label: "sinflar" },
      { value: "Davlat", label: "maktab turi" },
    ],
    tags: ["Umumta’lim", "Davlat maktabi", "Toshkent", "1986"],
  },
  about: {
    label: "Maktab haqida",
    title: "Maktab tarixi va",
    accent: "bugungi kuni",
    lead:
      "6-sonli umumta’lim maktabi 1986-yilda Toshkent shahrida tashkil etilgan. Maktabda 1-sinfdan 11-sinfgacha o‘quvchilar ta’lim oladi.",
    body:
      "Maktab davlat umumta’lim muassasasi bo‘lib, o‘quvchilarga davlat ta’lim standartlari asosida bilim beradi. O‘quv jarayonida ona tili, matematika, tabiiy fanlar, chet tillari, tarix, informatika va boshqa fanlar o‘qitiladi. Maktabda o‘quvchilarning bilim olishi, tarbiyasi va sog‘lom hayot tarzi uchun sharoit yaratishga e’tibor qaratiladi.",
    signature: { name: "Dilnoza Tursunova", role: "Maktab direktori" },
    quote:
      "Maktabning vazifasi — har bir o‘quvchiga puxta bilim berish, uni mustaqil fikrlashga va o‘z yo‘lini topishga tayyorlash.",
    imageCaption: "Maktab binosi",
    secondaryCaption: "Kutubxona",
    history: [
      { year: "1986", text: "Maktab tashkil etilib, birinchi o‘quvchilarni qabul qildi." },
      { year: "2004", text: "Maktab binosi ta’mirlanib, yangi o‘quv xonalari ishga tushirildi." },
      { year: "2019", text: "Informatika xonasi va kutubxona yangilandi." },
      { year: "2024", text: "O‘quv jarayoniga raqamli ta’lim vositalari joriy etildi." },
    ],
    pillars: [
      {
        tag: "01",
        title: "Umumta’lim",
        text: "1–11-sinflar uchun davlat ta’lim standartlariga muvofiq darslar olib boriladi.",
      },
      {
        tag: "02",
        title: "Tarbiya",
        text: "O‘quvchilarda mas’uliyat, hurmat va jamoada ishlash ko‘nikmalarini shakllantirishga e’tibor beriladi.",
      },
      {
        tag: "03",
        title: "Qo‘shimcha ta’lim",
        text: "To‘garaklar, sport mashg‘ulotlari va madaniy tadbirlar maktab hayotining bir qismidir.",
      },
    ],
    valuesLabel: "Asosiy yo‘nalishlar",
  },
  stats: {
    label: "Maktab raqamlarda",
    title: "Asosiy",
    accent: "ko‘rsatkichlar",
    note: "Quyidagi ko‘rsatkichlar demo maqsadida kiritilgan va rasmiy statistika hisoblanmaydi.",
    items: [
      { value: 2400, suffix: "+", label: "O‘quvchi", text: "1–11-sinflarda ta’lim olayotgan o‘quvchilar (demo)." },
      { value: 128, suffix: "", label: "O‘qituvchi", text: "Maktabda faoliyat yuritayotgan pedagog xodimlar (demo)." },
      { value: 64, suffix: "", label: "Sinf", text: "O‘quv xonalari va sinflar soni (demo)." },
      { value: 210, suffix: "+", label: "Natija", text: "Olimpiada va musobaqalardagi ishtirok (demo)." },
    ],
  },
  news: {
    label: "Yangiliklar",
    title: "Maktab",
    accent: "yangiliklari",
    lead: "Maktabdagi o‘quv jarayoni, tadbirlar va e’lonlar haqidagi ma’lumotlar.",
    featuredLabel: "So‘nggi yangilik",
    empty: "Hozircha yangiliklar yo‘q. Yangi materiallar tez orada shu yerda paydo bo‘ladi.",
    items: [
      {
        title: "Yangi o‘quv choragida darslar boshlandi",
        excerpt:
          "2026–2027-o‘quv yili ikkinchi choragi uchun dars jadvali tasdiqlandi. Barcha sinflar uchun darslar belgilangan tartibda olib boriladi.",
        category: "O‘quv jarayoni",
        date: "1-dekabr, 2026",
        readTime: "2 daqiqa",
      },
      {
        title: "Maktab kutubxonasiga yangi kitoblar keltirildi",
        excerpt:
          "Kutubxona fondi badiiy adabiyot va o‘quv qo‘llanmalari bilan to‘ldirildi. O‘quvchilar yangi kitoblardan hafta kunlari foydalanishlari mumkin.",
        category: "Kutubxona",
        date: "24-noyabr, 2026",
        readTime: "2 daqiqa",
      },
      {
        title: "Informatika xonasida amaliy mashg‘ulotlar davom etmoqda",
        excerpt:
          "Yuqori sinf o‘quvchilari kompyuter savodxonligi va dasturlash asoslari bo‘yicha amaliy topshiriqlarni bajarishmoqda.",
        category: "Informatika",
        date: "18-noyabr, 2026",
        readTime: "2 daqiqa",
      },
      {
        title: "Ota-onalar uchun ochiq muloqot kuni o‘tkazildi",
        excerpt:
          "Maktab rahbariyati va o‘qituvchilar ota-onalar bilan o‘quv jarayoni va tarbiya masalalari yuzasidan fikr almashdilar.",
        category: "Hamkorlik",
        date: "10-noyabr, 2026",
        readTime: "2 daqiqa",
      },
    ],
  },
  achievements: {
    label: "Yutuqlar",
    title: "O‘quvchilar",
    accent: "natijalari",
    lead:
      "Olimpiadalar, sport musobaqalari va ijodiy tanlovlardagi ishtirok haqida qisqacha ma’lumot.",
    note: "Ko‘rsatilgan natijalar demo maqsadida kiritilgan.",
    categories: ["Fan olimpiadalari", "Sport", "Ijodiy tanlovlar"],
    items: [
      {
        category: "Fan olimpiadalari",
        year: "2025",
        title: "Matematika olimpiadasi — tuman bosqichi",
        text: "9-sinf o‘quvchilari tuman bosqichida ishtirok etib, faxrli o‘rinlarni egalladilar (demo).",
        meta: "Tuman bosqichi · 2025",
      },
      {
        category: "Fan olimpiadalari",
        year: "2026",
        title: "Informatika bo‘yicha tanlov",
        text: "Yuqori sinf o‘quvchilari dasturlash asoslari yo‘nalishida loyihalari bilan qatnashdilar (demo).",
        meta: "Shahar bosqichi · 2026",
      },
      {
        category: "Sport",
        year: "2026",
        title: "Maktablararo futbol musobaqasi",
        text: "Maktab jamoasi tuman miqyosidagi musobaqada ishtirok etdi (demo).",
        meta: "Tuman musobaqasi · 2026",
      },
      {
        category: "Sport",
        year: "2025",
        title: "Yengil atletika musobaqasi",
        text: "O‘quvchilar 100 metrga yugurish va estafeta turlarida qatnashdilar (demo).",
        meta: "Maktab kubogi · 2025",
      },
      {
        category: "Ijodiy tanlovlar",
        year: "2025",
        title: "Rasm va qo‘lyozma tanlovi",
        text: "Boshlang‘ich sinf o‘quvchilari ijodiy ishlari bilan tanlovda ishtirok etdilar (demo).",
        meta: "Maktab tanlovi · 2025",
      },
      {
        category: "Ijodiy tanlovlar",
        year: "2026",
        title: "She’r kechasi",
        text: "O‘quvchilar o‘zbek va jahon shoirlari asarlarini o‘qib berishdi (demo).",
        meta: "Adabiy kecha · 2026",
      },
    ],
    certificate: {
      label: "Ishtirokchi",
      title: "Tashakkurnoma",
      text: "Tanlov va musobaqalar ishtirokchilari maktab boshqaruvi tomonidan rag‘batlantiriladi (demo).",
    },
  },
  teachers: {
    label: "O‘qituvchilar",
    title: "Pedagogik",
    accent: "jamoa",
    lead: "Maktabda faoliyat yuritayotgan o‘qituvchilar haqida qisqacha ma’lumot.",
    note: "O‘qituvchilar ismlari va ma’lumotlari demo sifatida keltirilgan.",
    profile: "Qisqacha ma’lumot",
    worksLabel: "Ishlaridan lavhalar",
    items: [
      {
        name: "Aziza Karimova",
        subject: "Matematika",
        role: "Oliy toifali o‘qituvchi",
        initials: "AK",
        quote: "Matematika darslarida mantiqiy fikrlash va masala yechish ko‘nikmalariga e’tibor beraman.",
        experience: "18 yillik tajriba",
      },
      {
        name: "Rustam Alimov",
        subject: "Fizika",
        role: "Fizika o‘qituvchisi",
        initials: "RA",
        quote: "Tajribalar orqali o‘quvchilarga fan asoslarini tushuntiraman.",
        experience: "12 yillik tajriba",
      },
      {
        name: "Madina Yusupova",
        subject: "Ingliz tili",
        role: "Ingliz tili o‘qituvchisi",
        initials: "MY",
        quote: "Chet tilini amaliy muloqot orqali o‘rgatishga harakat qilaman.",
        experience: "9 yillik tajriba",
      },
      {
        name: "Bekzod Toshmatov",
        subject: "Informatika",
        role: "Informatika o‘qituvchisi",
        initials: "BT",
        quote: "O‘quvchilarni kompyuter savodxonligi va dasturlash asoslariga o‘rgataman.",
        experience: "7 yillik tajriba",
      },
    ],
  },
  gallery: {
    label: "Galereya",
    title: "Maktab",
    accent: "hayoti",
    lead: "Maktab binosi, o‘quv xonalari va tadbirlardan olingan demo fotosuratlar.",
    note: "Barcha fotosuratlar demo maqsadida joylashtirilgan.",
    open: "Kattalashtirish",
    items: [
      { title: "Maktab binosi", album: "Bino", alt: "Maktab binosi ko‘rinishi" },
      { title: "O‘quv xonasi", album: "Darslar", alt: "O‘quv xonasida dars jarayoni" },
      { title: "Kutubxona", album: "Kutubxona", alt: "Maktab kutubxonasi" },
      { title: "Amaliy mashg‘ulot", album: "Darslar", alt: "O‘quvchilar amaliy mashg‘ulotda" },
      { title: "Sport zali", album: "Sport", alt: "Maktab sport zali" },
      { title: "Maktab tadbiri", album: "Tadbirlar", alt: "Maktabda o‘tkazilgan tadbir" },
      { title: "Dars jarayoni", album: "Darslar", alt: "Dars jarayonidan lavha" },
      { title: "Maktab hovlisi", album: "Bino", alt: "Maktab hovlisi" },
    ],
  },
  events: {
    label: "Tadbirlar",
    title: "Maktab",
    accent: "tadbirlari",
    lead: "Yaqin kunlarda o‘tkaziladigan uchrashuvlar, ochiq darslar va boshqa tadbirlar.",
    all: "Barcha tadbirlar",
    register: "Savollar uchun bog‘lanish",
    items: [
      {
        day: "18",
        month: "Dekabr",
        title: "Ota-onalar uchun ochiq kun",
        text: "Maktab rahbariyati va o‘qituvchilar ota-onalar bilan uchrashadi. O‘quv jarayoni bo‘yicha savollarga javob beriladi.",
        location: "Aktlar zali",
        time: "10:00–13:00",
        tag: "Uchrashuv",
      },
      {
        day: "24",
        month: "Dekabr",
        title: "Yangi yil bayrami",
        text: "Boshlang‘ich sinf o‘quvchilari uchun bayram dasturi o‘tkaziladi.",
        location: "Aktlar zali",
        time: "11:00",
        tag: "Bayram",
      },
      {
        day: "12",
        month: "Yanvar",
        title: "Fan haftaligi",
        text: "Matematika, fizika va informatika fanlari bo‘yicha ochiq darslar va tanlovlar o‘tkaziladi.",
        location: "O‘quv xonalari",
        time: "09:00–14:00",
        tag: "O‘quv jarayoni",
      },
    ],
  },
  contact: {
    label: "Aloqa",
    title: "Biz bilan",
    accent: "bog‘laning",
    lead:
      "Maktab haqida savollaringiz bo‘lsa, quyidagi aloqa ma’lumotlari orqali bog‘lanishingiz yoki xabar yuborishingiz mumkin.",
    addressLabel: "Manzil",
    address: "Toshkent shahri, 6-sonli umumta’lim maktabi (demo manzil)",
    phoneLabel: "Telefon",
    phone: "+998 71 000-00-06",
    emailLabel: "Elektron pochta",
    email: "info@school6.uz",
    hoursLabel: "Ish vaqti",
    hours: "Dushanba–shanba, 08:00–18:00",
    mapLabel: "Manzil (demo)",
    mapNote: "Sxema demo maqsadida ko‘rsatilgan.",
    formTitle: "Xabar yuborish",
    formNote: "Demo forma — ma’lumot serverga yuborilmaydi.",
    name: "Ismingiz",
    namePlaceholder: "Ism va familiya",
    emailField: "Email yoki telefon",
    emailPlaceholder: "Email yoki telefon raqami",
    message: "Xabar matni",
    messagePlaceholder: "Savolingizni qisqacha yozing...",
    consent: "Ma’lumotlarim demo forma doirasida qayta ishlanishiga roziman (serverga yuborilmaydi).",
    submit: "Yuborish",
    sending: "Yuborilmoqda...",
    success: "Xabaringiz qabul qilindi (demo)",
    successNote: "Bu demo forma bo‘lib, ma’lumot serverga yuborilmadi.",
    required: "Iltimos, barcha maydonlarni to‘ldiring.",
  },
  footer: {
    tagline:
      "Toshkent shahridagi 6-sonli davlat umumta’lim maktabining rasmiy sayti (demo).",
    navTitle: "Bo‘limlar",
    contactTitle: "Aloqa",
    followTitle: "Ijtimoiy tarmoqlar",
    newsletter: "Yangiliklar",
    newsletterNote: "",
    subscribe: "",
    rights: "© 2026 6-sonli umumta’lim maktabi. Barcha huquqlar himoyalangan.",
    demoNote: "Demo sayt — ma’lumotlar rasmiy manba hisoblanmaydi.",
    credits: "Foto: Pexels (demo).",
  },
};

const ru: Content = {
  meta: {
    title: "Школа № 6 — Ташкент",
    description:
      "Официальный демо-сайт государственной общеобразовательной школы № 6 в Ташкенте: новости, учителя, мероприятия и контакты.",
  },
  nav: {
    home: "Главная",
    about: "О школе",
    news: "Новости",
    teachers: "Учителя",
    achievements: "Достижения",
    gallery: "Галерея",
    events: "Мероприятия",
    contact: "Контакты",
    cta: "Контакты",
    menu: "Меню",
    close: "Закрыть",
    language: "Язык",
    aboutMenu: {
      history: "История",
      principal: "Слово директора",
      values: "Направления обучения",
    },
  },
  common: {
    demo: "Демо-информация",
    demoShort: "Демо",
    readMore: "Подробнее",
    viewAll: "Смотреть все",
    learnMore: "Узнать больше",
    scroll: "Прокрутите вниз",
    backToTop: "Наверх",
    all: "Все",
    openMenu: "Открыть меню",
    closeMenu: "Закрыть меню",
    next: "Следующий",
    prev: "Предыдущий",
    close: "Закрыть",
    noData: "Пока информация не добавлена.",
  },
  hero: {
    eyebrow: "Город Ташкент · Государственная общеобразовательная школа",
    titleLines: ["Общеобразовательная", "школа"],
    accent: "№ 6",
    description:
      "Официальный сайт общеобразовательной школы № 6 города Ташкента. Здесь вы можете ознакомиться с информацией о школе, новостями, учителями и контактами.",
    ctaPrimary: "О школе",
    ctaSecondary: "Контактная информация",
    badge: "С 1986 года",
    floatingTitle: "1986",
    floatingText: "Год основания школы",
    mini: [
      { value: "1986", label: "год основания" },
      { value: "1–11", label: "классы" },
      { value: "Гос.", label: "тип школы" },
    ],
    tags: ["Общеобразовательная", "Государственная школа", "Ташкент", "1986"],
  },
  about: {
    label: "О школе",
    title: "История школы и",
    accent: "сегодняшний день",
    lead:
      "Общеобразовательная школа № 6 была основана в 1986 году в городе Ташкенте. В школе обучаются ученики с 1 по 11 класс.",
    body:
      "Школа является государственным общеобразовательным учреждением и даёт знания на основе государственных образовательных стандартов. Изучаются родной язык, математика, естественные науки, иностранные языки, история, информатика и другие предметы. В школе уделяется внимание созданию условий для учёбы, воспитания и здорового образа жизни.",
    signature: { name: "Дилноза Турсунова", role: "Директор школы" },
    quote:
      "Задача школы — дать каждому ученику прочные знания и подготовить его к самостоятельному мышлению и поиску своего пути.",
    imageCaption: "Здание школы",
    secondaryCaption: "Библиотека",
    history: [
      { year: "1986", text: "Школа была основана и приняла первых учеников." },
      { year: "2004", text: "Здание школы отремонтировано, открыты новые классы." },
      { year: "2019", text: "Обновлены кабинет информатики и библиотека." },
      { year: "2024", text: "В учебный процесс внедрены цифровые образовательные средства." },
    ],
    pillars: [
      {
        tag: "01",
        title: "Общее образование",
        text: "Занятия для 1–11 классов проводятся по государственным образовательным стандартам.",
      },
      {
        tag: "02",
        title: "Воспитание",
        text: "Уделяется внимание ответственности, уважению и навыкам работы в коллективе.",
      },
      {
        tag: "03",
        title: "Дополнительное образование",
        text: "Кружки, спортивные занятия и культурные мероприятия являются частью школьной жизни.",
      },
    ],
    valuesLabel: "Основные направления",
  },
  stats: {
    label: "Школа в цифрах",
    title: "Основные",
    accent: "показатели",
    note: "Приведённые показатели являются демо-данными и не являются официальной статистикой.",
    items: [
      { value: 2400, suffix: "+", label: "Ученики", text: "Ученики 1–11 классов (демо)." },
      { value: 128, suffix: "", label: "Учителя", text: "Педагогические работники школы (демо)." },
      { value: 64, suffix: "", label: "Классы", text: "Учебные кабинеты и классы (демо)." },
      { value: 210, suffix: "+", label: "Результаты", text: "Участие в олимпиадах и конкурсах (демо)." },
    ],
  },
  news: {
    label: "Новости",
    title: "Школьные",
    accent: "новости",
    lead: "Информация об учебном процессе, мероприятиях и объявлениях.",
    featuredLabel: "Последняя новость",
    empty: "Пока новостей нет. Новые материалы скоро появятся здесь.",
    items: [
      {
        title: "Начались занятия в новой учебной четверти",
        excerpt:
          "Утверждено расписание на вторую четверть 2026–2027 учебного года. Занятия для всех классов проводятся по установленному порядку.",
        category: "Учебный процесс",
        date: "1 декабря, 2026",
        readTime: "2 минуты",
      },
      {
        title: "В школьную библиотеку поступили новые книги",
        excerpt:
          "Фонд библиотеки пополнился художественной литературой и учебными пособиями. Ученики могут пользоваться новыми книгами в будние дни.",
        category: "Библиотека",
        date: "24 ноября, 2026",
        readTime: "2 минуты",
      },
      {
        title: "В кабинете информатики продолжаются практические занятия",
        excerpt:
          "Старшеклассники выполняют практические задания по компьютерной грамотности и основам программирования.",
        category: "Информатика",
        date: "18 ноября, 2026",
        readTime: "2 минуты",
      },
      {
        title: "Для родителей прошёл день открытого общения",
        excerpt:
          "Руководство школы и учителя обсудили с родителями вопросы учебного процесса и воспитания.",
        category: "Сотрудничество",
        date: "10 ноября, 2026",
        readTime: "2 минуты",
      },
    ],
  },
  achievements: {
    label: "Достижения",
    title: "Результаты",
    accent: "учеников",
    lead: "Краткая информация об участии в олимпиадах, спортивных соревнованиях и творческих конкурсах.",
    note: "Указанные результаты являются демо-данными.",
    categories: ["Предметные олимпиады", "Спорт", "Творческие конкурсы"],
    items: [
      {
        category: "Предметные олимпиады",
        year: "2025",
        title: "Олимпиада по математике — районный этап",
        text: "Ученики 9 классов приняли участие в районном этапе и заняли призовые места (демо).",
        meta: "Районный этап · 2025",
      },
      {
        category: "Предметные олимпиады",
        year: "2026",
        title: "Конкурс по информатике",
        text: "Старшеклассники представили проекты по основам программирования (демо).",
        meta: "Городской этап · 2026",
      },
      {
        category: "Спорт",
        year: "2026",
        title: "Межшкольные соревнования по футболу",
        text: "Команда школы приняла участие в районных соревнованиях (демо).",
        meta: "Районные соревнования · 2026",
      },
      {
        category: "Спорт",
        year: "2025",
        title: "Соревнования по лёгкой атлетике",
        text: "Ученики участвовали в забеге на 100 метров и эстафетах (демо).",
        meta: "Кубок школы · 2025",
      },
      {
        category: "Творческие конкурсы",
        year: "2025",
        title: "Конкурс рисунков и почерка",
        text: "Ученики начальных классов приняли участие с творческими работами (демо).",
        meta: "Школьный конкурс · 2025",
      },
      {
        category: "Творческие конкурсы",
        year: "2026",
        title: "Вечер поэзии",
        text: "Ученики читали произведения узбекских и зарубежных поэтов (демо).",
        meta: "Литературный вечер · 2026",
      },
    ],
    certificate: {
      label: "Участник",
      title: "Благодарственное письмо",
      text: "Участники конкурсов поощряются руководством школы (демо).",
    },
  },
  teachers: {
    label: "Учителя",
    title: "Педагогический",
    accent: "коллектив",
    lead: "Краткая информация об учителях, работающих в школе.",
    note: "Имена и данные учителей приведены как демо-информация.",
    profile: "Краткая информация",
    worksLabel: "Фото из их работы",
    items: [
      {
        name: "Азиза Каримова",
        subject: "Математика",
        role: "Учитель высшей категории",
        initials: "АК",
        quote: "На уроках математики уделяю внимание логическому мышлению и навыкам решения задач.",
        experience: "18 лет стажа",
      },
      {
        name: "Рустам Алимов",
        subject: "Физика",
        role: "Учитель физики",
        initials: "РА",
        quote: "Объясняю основы физики через опыты.",
        experience: "12 лет стажа",
      },
      {
        name: "Мадина Юсупова",
        subject: "Английский язык",
        role: "Учитель английского языка",
        initials: "МЮ",
        quote: "Стараюсь обучать иностранному языку через практическое общение.",
        experience: "9 лет стажа",
      },
      {
        name: "Бекзод Тошматов",
        subject: "Информатика",
        role: "Учитель информатики",
        initials: "БТ",
        quote: "Обучаю учеников компьютерной грамотности и основам программирования.",
        experience: "7 лет стажа",
      },
    ],
  },
  gallery: {
    label: "Галерея",
    title: "Школьная",
    accent: "жизнь",
    lead: "Демо-фотографии здания школы, классов и мероприятий.",
    note: "Все фотографии размещены в демонстрационных целях.",
    open: "Увеличить",
    items: [
      { title: "Здание школы", album: "Здание", alt: "Вид здания школы" },
      { title: "Учебный класс", album: "Уроки", alt: "Урок в классе" },
      { title: "Библиотека", album: "Библиотека", alt: "Школьная библиотека" },
      { title: "Практическое занятие", album: "Уроки", alt: "Ученики на практическом занятии" },
      { title: "Спортивный зал", album: "Спорт", alt: "Школьный спортивный зал" },
      { title: "Школьное мероприятие", album: "Мероприятия", alt: "Мероприятие в школе" },
      { title: "Урок", album: "Уроки", alt: "Момент урока" },
      { title: "Школьный двор", album: "Здание", alt: "Школьный двор" },
    ],
  },
  events: {
    label: "Мероприятия",
    title: "Школьные",
    accent: "мероприятия",
    lead: "Ближайшие встречи, открытые уроки и другие мероприятия.",
    all: "Все мероприятия",
    register: "Связаться по вопросам",
    items: [
      {
        day: "18",
        month: "Декабрь",
        title: "Открытый день для родителей",
        text: "Руководство школы и учителя встретятся с родителями и ответят на вопросы об учебном процессе.",
        location: "Актовый зал",
        time: "10:00–13:00",
        tag: "Встреча",
      },
      {
        day: "24",
        month: "Декабрь",
        title: "Новогодний праздник",
        text: "Для учеников начальных классов будет проведена праздничная программа.",
        location: "Актовый зал",
        time: "11:00",
        tag: "Праздник",
      },
      {
        day: "12",
        month: "Январь",
        title: "Неделя предметов",
        text: "Пройдут открытые уроки и конкурсы по математике, физике и информатике.",
        location: "Учебные кабинеты",
        time: "09:00–14:00",
        tag: "Учебный процесс",
      },
    ],
  },
  contact: {
    label: "Контакты",
    title: "Свяжитесь",
    accent: "с нами",
    lead:
      "Если у вас есть вопросы о школе, вы можете связаться с нами по указанным ниже контактам или отправить сообщение.",
    addressLabel: "Адрес",
    address: "Город Ташкент, общеобразовательная школа № 6 (демо-адрес)",
    phoneLabel: "Телефон",
    phone: "+998 71 000-00-06",
    emailLabel: "Электронная почта",
    email: "info@school6.uz",
    hoursLabel: "Часы работы",
    hours: "Понедельник–суббота, 08:00–18:00",
    mapLabel: "Расположение (демо)",
    mapNote: "Схема приведена в демонстрационных целях.",
    formTitle: "Отправить сообщение",
    formNote: "Демо-форма — данные не отправляются на сервер.",
    name: "Ваше имя",
    namePlaceholder: "Имя и фамилия",
    emailField: "Email или телефон",
    emailPlaceholder: "Email или номер телефона",
    message: "Текст сообщения",
    messagePlaceholder: "Кратко напишите ваш вопрос...",
    consent: "Я согласен на обработку данных в рамках демо-формы (не отправляется на сервер).",
    submit: "Отправить",
    sending: "Отправка...",
    success: "Ваше сообщение принято (демо)",
    successNote: "Это демо-форма — данные не были отправлены на сервер.",
    required: "Пожалуйста, заполните все поля.",
  },
  footer: {
    tagline:
      "Официальный демо-сайт государственной общеобразовательной школы № 6 города Ташкента.",
    navTitle: "Разделы",
    contactTitle: "Контакты",
    followTitle: "Соцсети",
    newsletter: "Новости",
    newsletterNote: "",
    subscribe: "",
    rights: "© 2026 Общеобразовательная школа № 6. Все права защищены.",
    demoNote: "Демо-сайт — информация не является официальным источником.",
    credits: "Фото: Pexels (демо).",
  },
};


/* ---------- 2026 new Uzbek alphabet ----------
   The revised Latin alphabet (28 letters + the tutuq belgisi \u02BC)
   replaces o\u02BB -> \u00F6, g\u02BB -> \u011F, sh -> \u015F, ch -> \u00E7.
   The "ng" digraph is no longer a separate alphabet unit (it is just
   the letters n + g), so its spelling stays unchanged. Dictionary
   texts are authored in the familiar 1995 orthography and converted
   to the new alphabet here. */

const TUTUQ = "\u02BC"; // modifier letter apostrophe (tutuq belgisi)

function mapContentStrings<T>(value: T, fn: (text: string) => string): T {
  if (typeof value === "string") return fn(value) as T;
  if (Array.isArray(value)) {
    return value.map((entry) => mapContentStrings(entry, fn)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      out[key] = mapContentStrings(entry, fn);
    }
    return out as T;
  }
  return value;
}

function toNewAlphabetLatin(text: string): string {
  return text
    .replace(/[Oo][‘’'ʻʼ]/g, (m) => (m[0] === "O" ? "Ö" : "ö"))
    .replace(/[Gg][‘’'ʻʼ]/g, (m) => (m[0] === "G" ? "Ğ" : "ğ"))
    .replace(/sh/gi, (m) => (m[0] === "S" ? "Ş" : "ş"))
    .replace(/ch/gi, (m) => (m[0] === "C" ? "Ç" : "ç"))
    .replace(/[‘’'ʻ]/g, TUTUQ);
}

export const dictionaries: Record<Locale, Content> = {
  uz: mapContentStrings(uz, toNewAlphabetLatin),
  ru,
};

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Content;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("uz");

  useEffect(() => {
    const stored = window.localStorage.getItem("school6-locale") as Locale | null;
    if (stored && dictionaries[stored]) {
      setLocaleState(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "ru" ? "ru" : "uz";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem("school6-locale", next);
    } catch {
      /* private mode */
    }
  }, []);

  const value = useMemo(
    () => ({ locale, setLocale, t: dictionaries[locale] }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return ctx;
}
