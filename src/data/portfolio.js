export const navItems = [
  { href: "#about", label: "Tentang" },
  { href: "#projects", label: "Proyek" },
  { href: "#process", label: "Fokus" },
  { href: "#contact", label: "Kontak" },
];

export const heroStats = [
  { value: "900+", label: "Pengguna simultan yang didukung" },
  { value: "2", label: "Peran profesional" },
  { value: "45+", label: "Repository publik" },
];

export const aboutCards = [
  {
    title: "Pengalaman utama saya",
    description:
      "Saya memiliki pengalaman sebagai Fullstack Developer di PT Tata Informasi Asia, dengan fokus pada pengembangan Learning Management System berbasis Laravel 11, Vue 3, PostgreSQL, Redis, Docker, dan GitLab CI/CD.",
  },
  {
    title: "Cara saya membangun sistem",
    description:
      "Saya terbiasa merancang RESTful API, menghubungkan frontend dan backend, menyusun struktur data, serta memastikan alur fitur tetap jelas dari sisi pengguna maupun implementasi teknis.",
  },
  {
    title: "Hal yang saya jaga",
    description:
      "Saya terbiasa menjaga performa, melakukan debugging, dan memastikan stabilitas aplikasi. Pengalaman QA juga membuat saya lebih peka terhadap validasi, kemudahan pengujian, dan detail yang sering terlewat di tahap implementasi.",
  },
];

export const projects = [
  {
    accentClass: "accent-violet",
    badge: "Next.js • Go • PostgreSQL",
    title: "Tracklume",
    isLatest: true,
    description:
      "Issue tracker fullstack untuk tim kecil dan proyek produk. Tracklume mengelola task, bug, dan feature request melalui Kanban, dashboard proyek, assignment, riwayat aktivitas, serta akses berbasis peran.",
    tags: ["Next.js", "TypeScript", "Go", "PostgreSQL", "RBAC"],
    repoUrl: "https://github.com/Basith-08/tracklume-web",
    apiUrl: "https://github.com/Basith-08/tracklume-api",
    liveUrl: "https://tracklume.asfinebasith.my.id",
    ctaLabel: "Repo Web",
    apiLabel: "Repo API",
  },
  {
    accentClass: "accent-sky",
    badge: "React • Go • PostgreSQL",
    title: "E-Form Employee Management",
    description:
      "Sistem manajemen data karyawan dengan dashboard admin dan pengguna, autentikasi, otorisasi berbasis peran, unggah dokumen, serta alur profil karyawan yang terhubung ke REST API.",
    tags: ["React", "TypeScript", "Go", "Gin", "PostgreSQL"],
    repoUrl: "https://github.com/Basith-08/eform",
    apiUrl: "https://github.com/Basith-08/eform-api",
    liveUrl: "https://eform.asfinebasith.my.id",
    ctaLabel: "Repo Web",
    apiLabel: "Repo API",
  },
  {
    accentClass: "accent-mint",
    badge: "Docker • Traefik • GitHub Actions",
    title: "Platform Production",
    description:
      "Sumber utama infrastruktur production berbasis Docker Compose. Platform ini menstandarkan deployment aplikasi melalui GitHub Actions, GHCR, Traefik, monitoring, dan backup pada server Ubuntu.",
    tags: ["Docker Compose", "Traefik", "GHCR", "CI/CD", "Ubuntu"],
    repoUrl: "https://github.com/Basith-08/platform-production",
    ctaLabel: "Repo",
  },
  {
    accentClass: "accent-mint",
    badge: "Proyek Privat • Go",
    title: "civiAlert",
    description:
      "civiAlert adalah bot Telegram privat untuk sinkronisasi, notifikasi, dan kontrol terbatas LMS ITTS. Aplikasi ini mengambil data LMS ke PostgreSQL lokal, lalu mengirim pengingat, persetujuan pengguna, dan pembaruan penting ke Telegram dengan kontrol pemilik akun. Proyek ini menunjukkan fokus saya pada automasi alur kerja, integrasi sistem, dan perkakas internal untuk kebutuhan operasional nyata.",
    tags: ["Go", "Telegram Bot", "Automation", "LMS"],
    repoUrl: "",
    ctaLabel: "Repo Privat",
  },
  {
    accentClass: "accent-sky",
    badge: "Vue 3 • TypeScript",
    title: "Garda KawalMBG Prototype",
    isLatest: false,
    description:
      "Prototype aplikasi monitoring distribusi MBG dengan peran regulator dan vendor. Proyek ini menunjukkan kemampuan merancang dashboard, alur multi-peran, sistem peringatan, dan pengalaman penggunaan yang mendekati aplikasi production.",
    tags: ["Vue 3", "TypeScript", "PrimeVue", "Pinia", "Vite"],
    repoUrl: "https://github.com/Basith-08/garda-KawalMBG-prototype",
    ctaLabel: "Repo",
    liveUrl: "https://garda-kawal-mbg-prototype.vercel.app/",
  },
  {
    accentClass: "accent-violet",
    badge: "Go • Vue 3 • RBAC",
    title: "PermifyKit",
    isLatest: false,
    description:
      "Starter kit fullstack untuk implementasi Role-Based Access Control yang dirancang agar siap dikembangkan lebih lanjut. Proyek ini menunjukkan perhatian saya pada arsitektur yang bersih, kontrak otorisasi, dan fondasi aplikasi web yang aman serta terstruktur.",
    tags: ["Go", "Vue 3", "PostgreSQL", "Tailwind CSS", "RBAC"],
    repoUrl: "https://github.com/Basith-08/PermifyKit",
    ctaLabel: "Repo",
  },
  {
    accentClass: "accent-gold",
    badge: "Vue 3 Design System",
    title: "Rose UI",
    isLatest: false,
    description:
      "Design system dan component library berbasis Vue 3 yang saya bangun untuk menjaga konsistensi UI dari level token hingga komponen. Proyek ini memperkuat rekayasa frontend, penggunaan ulang komponen, dan alur distribusi paket.",
    tags: ["Vue 3", "Design System", "pnpm Workspace", "UI Library", "Tokens"],
    repoUrl: "https://github.com/Basith-08/rose-ui",
    ctaLabel: "Repo",
  },
];

export const processItems = [
  {
    number: "01",
    title: "Backend yang terstruktur",
    description:
      "Saya terbiasa memikirkan kontrak API, struktur modul, dan alur data agar fitur tidak hanya jalan, tetapi juga mudah dikembangkan.",
  },
  {
    number: "02",
    title: "Integrasi yang rapi",
    description:
      "Saya nyaman menghubungkan frontend, backend, database, dan kebutuhan bisnis menjadi alur yang konsisten serta mudah dipahami pengguna.",
  },
  {
    number: "03",
    title: "Kualitas yang terjaga",
    description:
      "Saya memperhatikan performa, validasi, debugging, dan pengujian karena kualitas aplikasi biasanya ditentukan oleh detail-detail implementasi kecil.",
  },
];
