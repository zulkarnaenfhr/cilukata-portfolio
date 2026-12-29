export type Lang = 'en' | 'id';

export type TrackKey = 'mandarin' | 'english' | 'japanese';

export interface LanguageTrack {
  id: TrackKey;
  code: string;
  scriptSample: string;
  accentColor: string;
  softBg: string;
  sections: number;
  units: number;
  lessons: number;
  exercises: number;
  levels?: { label: string; units: number; lessons: number; exercises: number; note?: string }[];
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
}

export const LIVE_APP_URL = 'https://cilukata-web.vercel.app';

export const GLOBAL_STATS = {
  languages: 3,
  sections: 46,
  units: 342,
  lessons: 2164,
  exercises: 25543,
  jpDictWords: 25368,
  jpStrokeChars: 1872,
  kidsDictWords: 1163,
  kidsDictChars: 43,
} as const;

export const LANGUAGE_TRACKS: LanguageTrack[] = [
  {
    id: 'mandarin',
    code: 'ZH-CN',
    scriptSample: '你好',
    accentColor: '#A84A34',
    softBg: '#FBE9E4',
    sections: 6,
    units: 74,
    lessons: 634,
    exercises: 6907,
    title: {
      en: 'Mandarin Chinese',
      id: 'Bahasa Mandarin',
    },
    subtitle: {
      en: 'Structured curriculum from basics to everyday conversation, complete with pinyin tables and Hanzi writing.',
      id: 'Kurikulum terstruktur dari dasar hingga percakapan sehari-hari, lengkap dengan tabel pinyin dan latihan menulis Hanzi.',
    },
    highlights: {
      en: [
        '6 sections · 74 units · 634 lessons · 6,907 exercises',
        'Dedicated Hanzi writing practice by unit (/menulis)',
        'Tone-aware pinyin lookup & Kids Mode filtered vocabulary',
        'Long-story Video Call practice with pre-recorded voices',
      ],
      id: [
        '6 bagian · 74 unit · 634 pelajaran · 6.907 soal',
        'Latihan menulis Hanzi terpandu per unit (/menulis)',
        'Pencarian pinyin lengkap & kosakata tersaring Mode Anak',
        'Latihan Video Call cerita panjang dengan suara rekaman',
      ],
    },
  },
  {
    id: 'english',
    code: 'EN-US',
    scriptSample: 'Hello',
    accentColor: '#0F5257',
    softBg: '#EDF5F3',
    sections: 6,
    units: 50,
    lessons: 423,
    exercises: 4215,
    title: {
      en: 'English',
      id: 'Bahasa Inggris',
    },
    subtitle: {
      en: 'Practical everyday English designed for Indonesian learners, including storytelling drills and safe Kids Mode.',
      id: 'Bahasa Inggris praktis sehari-hari untuk pelajar Indonesia, lengkap dengan latihan bercerita dan Mode Anak yang aman.',
    },
    highlights: {
      en: [
        '6 sections · 50 units · 423 lessons · 4,215 exercises',
        '8 interactive English stories for speaking & comprehension',
        'Bilingual UI toggle (Indonesian & English labels)',
        'Built-in speech recognition with graceful fallback',
      ],
      id: [
        '6 bagian · 50 unit · 423 pelajaran · 4.215 soal',
        '8 cerita interaktif bahasa Inggris untuk latihan bicara',
        'Tampilan dua bahasa (Indonesia & Inggris)',
        'Pengenalan ucapan browser dengan cadangan aman',
      ],
    },
  },
  {
    id: 'japanese',
    code: 'JA-JP',
    scriptSample: 'こんにちは',
    accentColor: '#5B4B7A',
    softBg: '#EFEBF5',
    sections: 34,
    units: 218,
    lessons: 1107,
    exercises: 14421,
    levels: [
      { label: 'Basic / N5', units: 38, lessons: 207, exercises: 2507 },
      { label: 'JLPT N4', units: 28, lessons: 140, exercises: 1800 },
      { label: 'JLPT N3', units: 52, lessons: 260, exercises: 3444 },
      { label: 'JLPT N2', units: 60, lessons: 300, exercises: 3998, note: 'Beta' },
      { label: 'JLPT N1', units: 40, lessons: 200, exercises: 2672, note: 'Beta' },
    ],
    title: {
      en: 'Japanese (Web Exclusive)',
      id: 'Bahasa Jepang (Eksklusif Web)',
    },
    subtitle: {
      en: 'Full progression from Basic/N5 up to N3, plus N2 and N1 beta tracks — powered by JMdict and KanjiVG stroke data.',
      id: 'Progresi lengkap dari Dasar/N5 hingga N3, ditambah jalur beta N2 dan N1 — didukung kamus JMdict dan data goresan KanjiVG.',
    },
    highlights: {
      en: [
        '25,368-word dictionary built from JMdict & course data',
        '1,872 kana & kanji characters with stroke-order data',
        '4 Video Call characters, scenarios & topics with furigana',
        'Japanese speech scoring (ja-JP) & bilingual lesson labels',
      ],
      id: [
        'Kamus 25.368 kata dari JMdict dan materi kursus',
        '1.872 karakter kana & kanji dengan data urutan goresan',
        '4 tokoh, skenario, dan topik Video Call dengan furigana',
        'Penilaian ucapan Jepang (ja-JP) & label pelajaran dua bahasa',
      ],
    },
  },
];

export const FEATURES = [
  {
    id: 'map',
    icon: 'Map',
    color: '#0F5257',
    bg: '#EDF5F3',
    route: '/peta',
    title: { en: 'Structured Learning Map', id: 'Peta Belajar Terstruktur' },
    desc: {
      en: 'Progressive sections, units, and unit guides with XP tracking, daily streaks, and unlimited hearts so learners never hit paywalls.',
      id: 'Bagian, unit, dan panduan terstruktur dengan XP, hari beruntun, dan hati tak terbatas tanpa hambatan berbayar.',
    },
  },
  {
    id: 'videocall',
    icon: 'Video',
    color: '#A84A34',
    bg: '#FBE9E4',
    route: '/panggilan',
    title: { en: 'Interactive Video Call', id: 'Video Call Interaktif' },
    desc: {
      en: 'Simulated calls across 5 long-story groups, unit topics, 8 English stories, and 4 Japanese scenarios with furigana and pattern-based free chat.',
      id: 'Simulasi panggilan lewat 5 kelompok cerita panjang, topik unit, 8 cerita Inggris, dan 4 skenario Jepang lengkap dengan furigana.',
    },
  },
  {
    id: 'writing',
    icon: 'PenTool',
    color: '#5B4B7A',
    bg: '#EFEBF5',
    route: '/menulis',
    title: { en: 'Character Writing & Strokes', id: 'Latihan Menulis Aksara' },
    desc: {
      en: 'Guided Hanzi, kana, and kanji practice by unit with mastery tracking and 1,872 Japanese stroke-order references.',
      id: 'Latihan menulis Hanzi, kana, dan kanji per unit dengan pelacakan penguasaan serta 1.872 referensi urutan goresan Jepang.',
    },
  },
  {
    id: 'dict',
    icon: 'BookOpen',
    color: '#24733F',
    bg: '#E2F3E6',
    route: '/kamus',
    title: { en: 'Smart Chunked Dictionary', id: 'Kamus Pintar Hemat Data' },
    desc: {
      en: 'Lazy-loaded search across Hanzi, pinyin, Indonesian, English, and 25,368 Japanese entries without bloating the lesson bundle.',
      id: 'Pencarian cepat yang dimuat bertahap untuk Hanzi, pinyin, Indonesia, Inggris, dan 25.368 entri kamus Jepang.',
    },
  },
  {
    id: 'review',
    icon: 'Layers',
    color: '#7A5200',
    bg: '#F6E3C2',
    route: '/kartu · /buku · /ujian',
    title: { en: 'Retention & Assessment Suite', id: 'Kartu, Buku Salah & Ujian' },
    desc: {
      en: 'Spaced flashcards, automatic mistake book, end-of-unit exams, placement testing, and dedicated vocabulary review sessions.',
      id: 'Kartu hafalan, buku kesalahan otomatis, ujian akhir unit, tes penempatan, dan sesi ulangan kosakata.',
    },
  },
  {
    id: 'kids',
    icon: 'ShieldCheck',
    color: '#0F5257',
    bg: '#EDF5F3',
    route: 'Mode Anak (11–13)',
    title: { en: 'Safety-First Kids Mode', id: 'Mode Anak yang Aman' },
    desc: {
      en: 'Curated curriculum filtering and a dedicated 1,163-word kids dictionary so young learners only see age-appropriate content.',
      id: 'Penyaringan materi dan kamus khusus anak berisi 1.163 kata agar pelajar muda hanya melihat konten sesuai usia.',
    },
  },
] as const;

export const TECH_STACK = [
  {
    category: { en: 'Frontend & UI', id: 'Frontend & UI' },
    items: ['React 19', 'TypeScript 5.9', 'Vite 8', 'Atomic Design', 'WCAG AA Theme Tokens'],
    note: {
      en: 'Strict import boundaries enforced by automated architecture tests (arsitektur.spec.ts) and verified 4.5:1+ contrast ratios.',
      id: 'Batas impor komponen dijaga oleh tes otomatis (arsitektur.spec.ts) dengan rasio kontras minimal 4,5:1.',
    },
  },
  {
    category: { en: 'Data & Offline PWA', id: 'Data & PWA Offline' },
    items: ['Service Worker', 'localStorage Backup', 'Supabase Auth', 'Google OAuth', 'Chunked JSON'],
    note: {
      en: 'Installable on iOS, Android, and desktop with zero app-store fees. Progress syncs to Supabase without overwriting iOS accounts.',
      id: 'Bisa dipasang di iOS, Android, dan desktop tanpa biaya toko aplikasi. Kemajuan tersinkron aman ke Supabase.',
    },
  },
  {
    category: { en: 'Voice & TTS Pipeline', id: 'Mesin Suara & TTS' },
    items: ['Qwen3-TTS (Apache-2.0)', 'ONNX Runtime', 'Web Speech API', 'Automated Audio Tests'],
    note: {
      en: 'Every Video Call line is backed by locally generated recordings in public/suara/, verified by rekaman.service.spec.ts.',
      id: 'Setiap kalimat Video Call memiliki rekaman suara dari Qwen3-TTS dan diverifikasi oleh tes rekaman.service.spec.ts.',
    },
  },
  {
    category: { en: 'Quality & Tooling', id: 'Pengujian & Perkakas' },
    items: ['Vitest 4', 'Testing Library', 'Play-All-Lessons Suite', 'Vercel Prebuilt Deploy', 'Python Data Scripts'],
    note: {
      en: 'Automated checks validate TypeScript types, curriculum integrity, Japanese dictionary builds, and real Chrome offline reload behavior.',
      id: 'Pemeriksaan otomatis memvalidasi tipe data, integritas materi, kamus Jepang, dan uji offline di Chrome sungguhan.',
    },
  },
];

export const ROADMAP = [
  {
    phase: 'Phase 1',
    status: { en: 'Complete · Device QA', id: 'Selesai · Uji Perangkat' },
    badgeColor: '#24733F',
    badgeBg: '#E2F3E6',
    title: { en: 'Core Learning & Offline PWA', id: 'Belajar Inti & PWA Offline' },
    items: {
      en: [
        'Bilingual Mandarin & English curriculum with learning map and unit guides',
        'All interactive question types, daily streaks, XP, and unlimited hearts',
        'Kids Mode filtering, local backup, install prompt, and offline caching',
      ],
      id: [
        'Kurikulum dua bahasa Mandarin & Inggris lengkap dengan peta dan panduan unit',
        'Semua jenis soal interaktif, hari beruntun, XP, dan hati tak terbatas',
        'Saringan Mode Anak, cadangan lokal, petunjuk pasang, dan cache offline',
      ],
    },
  },
  {
    phase: 'Phase 2',
    status: { en: 'Complete · T23–T28 Staged', id: 'Selesai · T23–T28 Siap Terbit' },
    badgeColor: '#7A5200',
    badgeBg: '#F6E3C2',
    title: { en: 'Dictionary, Writing & Mastery Suite', id: 'Kamus, Menulis & Evaluasi' },
    items: {
      en: [
        'Lazy-loaded dictionary with Hanzi, pinyin, and 25,368 Japanese entries',
        'Guided Hanzi, kana, and kanji writing sessions with stroke-order data',
        'Flashcards, mistake book, unit exams, placement test, and vocab review',
      ],
      id: [
        'Kamus hemat data untuk Hanzi, pinyin, dan 25.368 entri bahasa Jepang',
        'Sesi menulis Hanzi, kana, dan kanji terpandu dengan data urutan goresan',
        'Kartu hafalan, buku kesalahan, ujian unit, tes penempatan, dan ulangan',
      ],
    },
  },
  {
    phase: 'Phase 3',
    status: { en: 'Complete · Native Review', id: 'Selesai · Cek Penutur Asli' },
    badgeColor: '#A84A34',
    badgeBg: '#FBE9E4',
    title: { en: 'Video Call & Japanese Expansion', id: 'Video Call & Ekspansi Jepang' },
    items: {
      en: [
        'Video Call hub with long stories, unit topics, and pattern-based free chat',
        'English storytelling practice (8 stories) with interactive prompts',
        'Japanese Video Call (4 topics, furigana, ja-JP scoring) + N2 & N1 beta courses',
      ],
      id: [
        'Tab Video Call dengan cerita panjang, topik unit, dan obrolan berpola',
        'Latihan bercerita bahasa Inggris (8 cerita) dengan petunjuk interaktif',
        'Video Call Jepang (4 topik, furigana, penilaian ucapan) + kursus beta N2 & N1',
      ],
    },
  },
];

export const COPY = {
  nav: {
    overview: { en: 'Overview', id: 'Ringkasan' },
    languages: { en: 'Languages', id: 'Bahasa' },
    features: { en: 'Features', id: 'Fitur' },
    architecture: { en: 'Architecture', id: 'Arsitektur' },
    roadmap: { en: 'Roadmap', id: 'Tahapan' },
    liveApp: { en: 'Open Live App', id: 'Buka Aplikasi' },
  },
  hero: {
    badge: {
      en: 'EdTech Product Profile · Offline-First PWA',
      id: 'Profil Produk EdTech · PWA Offline-First',
    },
    title: {
      en: 'Three languages, one joyful web app — built without app-store friction.',
      id: 'Tiga bahasa dalam satu aplikasi web — tanpa hambatan toko aplikasi.',
    },
    subtitle: {
      en: 'Cilukata turns structured Mandarin, English, and Japanese learning into an installable, offline-capable web platform with stroke-order writing, Video Call speaking practice, and a safety-first Kids Mode.',
      id: 'Cilukata menghadirkan belajar Mandarin, Inggris, dan Jepang yang terstruktur dalam platform web offline lengkap dengan latihan menulis aksara, Video Call interaktif, dan Mode Anak yang aman.',
    },
    ctaPrimary: { en: 'Launch Cilukata Web', id: 'Coba Cilukata Web' },
    ctaSecondary: { en: 'Explore Curriculum', id: 'Lihat Kurikulum' },
    statLabels: {
      languages: { en: 'Languages', id: 'Bahasa' },
      units: { en: 'Units', id: 'Unit' },
      lessons: { en: 'Lessons', id: 'Pelajaran' },
      exercises: { en: 'Exercises', id: 'Soal Interaktif' },
    },
  },
  mission: {
    eyebrow: { en: 'About Cilukata', id: 'Tentang Cilukata' },
    title: {
      en: 'Born to remove the $99/year gatekeeper between learners and great tools.',
      id: 'Lahir untuk menghapus hambatan biaya toko aplikasi bagi pelajar.',
    },
    p1: {
      en: 'Originally built as an iOS app, Cilukata expanded into a full Progressive Web App so learners on iPhone, iPad, Android, and desktop can study immediately from the browser — no store account, no subscription paywalls, and full offline support after the first visit.',
      id: 'Berawal dari aplikasi iOS, Cilukata berkembang menjadi Progressive Web App agar pelajar di iPhone, iPad, Android, dan laptop dapat langsung belajar lewat browser — tanpa akun toko aplikasi, tanpa paywall langganan, dan tetap jalan saat offline.',
    },
    p2: {
      en: 'Every design decision reflects the "Desa" aesthetic: warm paper backgrounds, deep forest teal, terracotta, and gold — paired with WCAG AA contrast checks so lessons stay calm, legible, and inviting for both adults and kids aged 11–13.',
      id: 'Tampilan "Desa" memadukan latar kertas hangat, hijau tua, bata, dan emas — dengan pemeriksaan kontras WCAG AA agar nyaman dan mudah dibaca oleh orang dewasa maupun anak usia 11–13 tahun.',
    },
    pillars: [
      {
        title: { en: 'Zero Store Cost', id: 'Tanpa Biaya Toko' },
        desc: {
          en: 'One React codebase deployed statically on Vercel for every screen size.',
          id: 'Satu kode React di Vercel untuk semua ukuran layar.',
        },
      },
      {
        title: { en: 'Unlimited Hearts', id: 'Hati Tak Terbatas' },
        desc: {
          en: 'Mistakes fuel the Mistake Book instead of locking learners out of study.',
          id: 'Kesalahan masuk ke Buku Kesalahan tanpa membatasi waktu belajar.',
        },
      },
      {
        title: { en: 'Offline Capable', id: 'Bisa Offline' },
        desc: {
          en: 'Pre-cached assets, local audio clips, and browser backups survive spotty networks.',
          id: 'Aset ter-cache, suara lokal, dan cadangan browser tetap jalan tanpa sinyal.',
        },
      },
    ],
  },
  languages: {
    eyebrow: { en: 'Curriculum Depth', id: 'Kedalaman Kurikulum' },
    title: {
      en: 'Verified curriculum across 3 languages and 46 sections.',
      id: 'Kurikulum terverifikasi dalam 3 bahasa dan 46 bagian.',
    },
    subtitle: {
      en: 'All counts below are extracted directly from Cilukata’s production course JSON datasets.',
      id: 'Seluruh angka di bawah diambil langsung dari berkas data kurikulum produksi Cilukata.',
    },
  },
  features: {
    eyebrow: { en: 'Product Suite', id: 'Fitur Utama' },
    title: {
      en: 'More than flashcards — a complete daily learning ecosystem.',
      id: 'Lebih dari kartu hafalan — ekosistem belajar harian yang utuh.',
    },
  },
  architecture: {
    eyebrow: { en: 'Engineering & Craft', id: 'Arsitektur & Rekayasa' },
    title: {
      en: 'Built like a maintainable product, backed by automated verification.',
      id: 'Dirancang rapi untuk jangka panjang dengan pengujian otomatis.',
    },
    subtitle: {
      en: 'From strict atomic design rules to local Qwen3-TTS audio pipelines, every layer is structured for clarity and zero bloat.',
      id: 'Dari aturan atomic design yang ketat hingga produksi suara Qwen3-TTS lokal, setiap lapisan dibangun untuk performa ringan.',
    },
  },
  roadmap: {
    eyebrow: { en: 'Release Timeline', id: 'Tahapan Pengembangan' },
    title: {
      en: 'Shipped in three focused phases.',
      id: 'Dibangun dalam tiga fase terarah.',
    },
  },
  cta: {
    title: {
      en: 'Explore Cilukata live in your browser.',
      id: 'Coba Cilukata langsung di browser Anda.',
    },
    subtitle: {
      en: 'Install it to your home screen, pick Mandarin, English, or Japanese, and start your first lesson offline-ready.',
      id: 'Pasang ke layar utama, pilih Mandarin, Inggris, atau Jepang, dan mulai pelajaran pertama Anda.',
    },
    button: { en: 'Open cilukata-web.vercel.app', id: 'Buka cilukata-web.vercel.app' },
  },
  footer: {
    tagline: {
      en: 'Company profile & product portfolio showcasing the Cilukata Web PWA ecosystem.',
      id: 'Profil produk dan portofolio ekosistem aplikasi web Cilukata.',
    },
    note: {
      en: 'Data sourced from ~/Belajar/Cilukata-Web & ~/Belajar/Cilukata-Suara-Mesin.',
      id: 'Data bersumber dari ~/Belajar/Cilukata-Web & ~/Belajar/Cilukata-Suara-Mesin.',
    },
  },
} as const;
