// Data Terstruktur Website DPS'C (Development Per Second Creator)

export const BRAND_INFO = {
  name: "DPS'C",
  fullName: "Development Per Second Creator",
  tagline: "Mitra Pertumbuhan Digital & Pengembang Website Modern",
  headline: "Bangun Kehadiran Digital yang Kredibel, Cepat, dan Transparan.",
  subheadline: "Kami membantu organisasi kampus, UMKM, instansi, dan personal mewujudkan website berkinerja tinggi dengan transparansi progres pengerjaan real-time.",
  email: "dpsc.webdev@gmail.com",
  whatsappNumber: "6285111759162",
  whatsappDisplay: "+62 851-1175-9162",
  address: "Indonesia (Remote-First Development Team)",
  socials: {
    instagram: "https://www.instagram.com/dpsc.webdev/",
    tiktok: "https://tiktok.com/@dpsc.dev",
    facebook: "https://facebook.com/dpsc.dev",
    linkedin: "https://linkedin.com/company/dpsc-creator"
  }
};

export const USP_LIST = [
  {
    id: "transparency",
    icon: "Activity",
    title: "Transparansi Progres Real-Time",
    badge: "Keunggulan Utama",
    description: "Tidak ada lagi rasa cemas bertanya 'sudah sampai mana?'. Anda selalu mendapatkan update timeline dan progres langsung selama proses pembuatan."
  },
  {
    id: "personal",
    icon: "Users",
    title: "Pendekatan Personal & Fleksibel",
    badge: "Bebas Kaku",
    description: "Diskusi santai dan solutif langsung bersama tim developer. Kami mendengarkan kebutuhan spesifik dan menyesuaikan alur kerja dengan kondisi Anda."
  },
  {
    id: "tech-edge",
    icon: "Zap",
    title: "Performa Cepat & Visual Menawan",
    badge: "Standar Modern",
    description: "Website ringan dengan skor Lighthouse tinggi (>90), tampilan mobile-first responsif, dan sentuhan visual interaktif yang memukau calon pelanggan."
  }
];

export const SERVICES = [
  {
    id: "landing-page",
    title: "Landing Page & Web Promosi",
    target: "Cocok untuk UMKM, Produk Baru, & Personal",
    description: "Halaman web fokus konversi tinggi dengan copywriting persuasif, CTA cepat ke WhatsApp, dan desain visual yang memikat dalam hitungan detik.",
    timeline: "3 - 7 Hari Kerja",
    deliverables: ["Desain Responsif Mobile", "Direct CTA WhatsApp", "Optimasi Kecepatan Cepat", "Integrasi Google Analytics"],
    popular: true
  },
  {
    id: "company-profile",
    title: "Website Company Profile",
    target: "Cocok untuk Instansi, Bisnis, & Himpunan",
    description: "Etalase digital profesional yang memperkenalkan profil, visi, layanan, dan kredibilitas organisasi Anda kepada mitra dan klien potensial.",
    timeline: "7 - 14 Hari Kerja",
    deliverables: ["Struktur Halaman Lengkap", "Katalog Layanan & Tim", "Desain Elegan Berkarakter", "SEO On-Page Dasar"]
  },
  {
    id: "custom-system",
    title: "Sistem Pemesanan & Web App",
    target: "Cocok untuk UMKM Aktif & Organisasi Kampus",
    description: "Solusi web interaktif dengan alur sistem khusus, seperti form pendaftaran bertahap, katalog inventaris, atau sistem reservasi otomatis.",
    timeline: "14 - 28 Hari Kerja",
    deliverables: ["Dashboard Manajemen Sederhana", "Database Terintegrasi", "Validasi Form Ketat", "Panduan Penggunaan"]
  },
  {
    id: "b2c-ecommerce",
    title: "Katalog B2C & E-Commerce Ringan",
    target: "Cocok untuk Toko Retail, Fashion, & Kuliner",
    description: "Katalog produk interaktif dengan fitur filter kategori, pencarian cepat, varian harga, dan tombol checkout langsung ke WhatsApp chat.",
    timeline: "10 - 20 Hari Kerja",
    deliverables: ["Galeri Multi-Produk", "Hitung Ongkir / Order WA", "Buku Panduan Update Produk", "Tampilan Ramah Smartphone"]
  },
  {
    id: "rebranding-digital",
    title: "Revamp & Rebranding Digital",
    target: "Cocok untuk Pemilik Web Lama yang Ingin Modernisasi",
    description: "Transformasi website lawas Anda menjadi lebih segar, cepat, estetik, dan relevan dengan tren antarmuka masa kini.",
    timeline: "7 - 14 Hari Kerja",
    deliverables: ["Audit UI/UX Website Lama", "Perombakan Visual Total", "Migrasi Data Aman", "Peningkatan Kecepatan Web"]
  }
];

export const WORKFLOW_STEPS = [
  { step: "01", title: "Konsultasi Santai", desc: "Diskusi gratis mengenai ide, tujuan bisnis, target pengguna, dan estimasi budget Anda." },
  { step: "02", title: "Analisis Kebutuhan", desc: "Kami merumuskan cakupan fitur, alur kerja (user flow), dan menyusun timeline transparan." },
  { step: "03", title: "Desain UI/UX", desc: "Pembuatan konsep visual dan mockup antarmuka yang modern, nyaman, dan berkarakter." },
  { step: "04", title: "Koding & Development", desc: "Proses coding bersih dengan update berkala yang bisa Anda pantau perkembangannya." },
  { step: "05", title: "Review & Revisi", desc: "Uji coba bersama. Kami memberikan ruang feedback dan penyesuaian hingga sesuai harapan." },
  { step: "06", title: "Peluncuran (Live)", desc: "Penyambungan domain, konfigurasi hosting cepat, dan pengujian akhir keamanan serta SEO." },
  { step: "07", title: "Dukungan & Garansi", desc: "Pendampingan pasca-peluncuran, garansi bug, serta panduan pengelolaan website." }
];

export const PRICING_PACKAGES = [
  {
    id: "kampus",
    badge: "Paling Hemat",
    name: "Paket Kampus & Acara",
    target: "Khusus Mahasiswa, Himpunan, BEM, & Panitia Event",
    priceRange: "Mulai Rp 499.000",
    description: "Solusi cepat untuk website acara kampus, seminar, pendaftaran delegasi, atau profil organisasi dengan deadline ketat.",
    features: [
      "1 Halaman Landing Page Acara / Himpunan",
      "Formulir Pendaftaran Terintegrasi Spreadsheet / Email",
      "Tampilan Responsif Mobile & Desktop",
      "Bebas Revisi Sesuai Kebutuhan Kampus",
      "Waktu Pengerjaan Kilat (3 - 5 Hari)",
      "Bantuan Setup Domain & Hosting Kampus"
    ],
    highlight: false,
    ctaText: "Pilih Paket Kampus"
  },
  {
    id: "umkm",
    badge: "Solusi UMKM",
    name: "Paket UMKM Starter",
    target: "Pemilik Usaha Kuliner, Toko, Jasa, & Kreator",
    priceRange: "Mulai Rp 899.000",
    description: "Bangun citra bisnis terpercaya dengan website katalog produk dan tombol order yang langsung terhubung ke WhatsApp.",
    features: [
      "Landing Page Promosi / Katalog Bisnis",
      "Tombol Order & Tanya Langsung ke WhatsApp",
      "Galeri Foto Produk & Daftar Harga Jelas",
      "Optimasi Loading Cepat & Ringan di HP",
      "Peta Lokasi Bisnis & Integrasi Media Sosial",
      "Garansi Maintenance & Pendampingan 1 Bulan"
    ],
    highlight: false,
    ctaText: "Pilih Paket UMKM"
  },
  {
    id: "pro",
    badge: "Paling Diminati ⭐",
    name: "Paket Bisnis & Company Profile",
    target: "Instansi, Korporasi, Startup, & Usaha Berkembang",
    priceRange: "Mulai Rp 2.499.000",
    description: "Website representatif berstandar industri dengan halaman interaktif lengkap untuk meningkatkan kredibilitas klien dan investor.",
    features: [
      "Multi-Section / Multi-Page (Beranda, Layanan, Portofolio, Kontak)",
      "Desain Visual Khusus (Bukan Template Pasaran)",
      "Animasi Interaktif Halus & Desain Modern",
      "Optimasi SEO On-Page Agar Mudah Ditemukan di Google",
      "Integrasi Form Kontak & Email Bisnis Resmi",
      "Garansi Pemeliharaan Penuh Selama 3 Bulan"
    ],
    highlight: true,
    ctaText: "Konsultasi Paket Bisnis"
  },
  {
    id: "custom",
    badge: "Sistem Khusus",
    name: "Paket Custom & Web App",
    target: "Kebutuhan Sistem Internal, Pemesanan, & Inventory",
    priceRange: "Konsultasi / Sesuai Scope",
    description: "Sistem web berbasis kebutuhan kustom Anda dengan backend database, alur pengguna bertahap, dan keamanan ketat.",
    features: [
      "Arsitektur Sistem & Database Custom",
      "Dashboard Manajemen & Pengelolaan Data",
      "Fitur Khusus (Booking, Reservasi, Filter Kompleks)",
      "Autentikasi Aman & Sanitasi Input Ketat",
      "Dokumentasi Teknis & Panduan Pemakaian",
      "Dukungan Skalabilitas Jangka Panjang"
    ],
    highlight: false,
    ctaText: "Diskusikan Kebutuhan Custom"
  }
];

export const TEAM_MEMBERS = [
  {
    name: "ZAHWAN",
    tag: "UI/UX & CONTENT STRATEGY",
    role: "UI/UX DESIGNER & CREATIVE LEAD",
    bio: "Merancang visual antarmuka presisi, alur pengalaman pengguna intuitif, dan memastikan pesan bisnis brand Anda tersampaikan dengan kuat.",
    image: "/team/zahwan.jpg",
    imagePosition: "50% 18%",
    socials: {
      linkedin: "https://www.linkedin.com/in/zahwan-ardy-septian/",
      instagram: "https://www.instagram.com/zahwanardy/",
      email: ""
    }
  },
  {
    name: "FATUR",
    tag: "BACK-END & INFRASTRUCTURE",
    role: "BACK-END & CLOUD ARCHITECT",
    bio: "Menangani arsitektur data, keamanan form, integrasi API sistem, serta keandalan cloud hosting agar website Anda selalu stabil.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    imagePosition: "top center",
    socials: {
      linkedin: "https://www.linkedin.com/in/fturrchmn/",
      instagram: "https://www.instagram.com/ftrr_chmn/",
      email: "mailto:ptr330rachman@gmail.com"
    }
  },
  {
    name: "HAFIZH",
    tag: "FRONT-END & CREATIVE TECH",
    role: "FRONT-END ENGINEER & TECH LEAD",
    bio: "Menghidupkan desain visual menjadi web interaktif berkinerja tinggi. Spesialis React, Three.js, dan optimasi kecepatan rendering.",
    image: "/team/hafizh.jpg?v=2",
    imagePosition: "50% 32%",
    socials: {
      linkedin: "https://www.linkedin.com/in/hafizh-ala-udin-fajri-860593317",
      instagram: "https://www.instagram.com/hafizhfajrii/",
      email: "mailto:hafizhalaudinf@gmail.com"
    }
  },
  {
    name: "DARREN",
    tag: "PROJECT MANAGEMENT & CLIENT LEAD",
    role: "PROJECT MANAGER (PM)",
    bio: "Mengawal timeline proyek, koordinasi kebutuhan klien, serta memastikan setiap tahap pengembangan berjalan tepat waktu, terukur, dan transparan.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
    imagePosition: "top center",
    socials: {
      linkedin: "https://www.linkedin.com/in/mdarrenachillessetiawan/",
      instagram: "https://www.instagram.com/darrrensetiawan/",
      email: ""
    }
  }
];

export const PORTFOLIO_CATEGORIES = [
  { key: "all", label: "SEMUA PROYEK" },
  { key: "profil", label: "COMPANY PROFILE, EVENT & PERSONAL" },
  { key: "bisnis", label: "PEMESANAN & MARKETING" },
  { key: "aplikasi", label: "LMS, EDUKASI 3D & WEB VR" }
];

export const PORTFOLIO_PROJECTS = [
  {
    id: "desa-resapombo",
    categoryKey: "profil",
    title: "DESA RESAPOMBO",
    categoryLabel: "Website Pemerintahan & Company Profile",
    image: "/portfolio/desa-resapombo.jpg",
    link: "https://resapombo.biz.id/",
    featured: true
  },
  {
    id: "xl-satu",
    categoryKey: "bisnis",
    title: "XL SATU SALES",
    categoryLabel: "Website Sales & Landing Page Internet",
    image: "/portfolio/xl-satu.jpg",
    link: "https://www.internet-cepat.id/",
    featured: true
  },
  {
    id: "zoonius-3d",
    categoryKey: "aplikasi",
    title: "ZOONIUS 3D",
    categoryLabel: "Website Edukatif Interaktif 3D",
    image: "/portfolio/zoonius-3d.jpg?v=2",
    link: "",
    featured: true
  },
  {
    id: "pangania",
    categoryKey: "bisnis",
    title: "PANGANIA",
    categoryLabel: "Website Pemesanan & Katalog Produk",
    image: "/portfolio/pangania.jpg",
    link: "",
    featured: false
  },
  {
    id: "brawijaya-film-festival",
    categoryKey: "profil",
    title: "BRAWIJAYA FILM FESTIVAL 2026",
    categoryLabel: "Website Event & Festival Kampus",
    image: "/portfolio/brawijaya-film-festival.jpg",
    link: "https://www.brawijayafilmfestival.my.id/",
    featured: false
  },
  {
    id: "beasiswa-lentera-bangsa",
    categoryKey: "aplikasi",
    title: "BEASISWA LENTERA BANGSA",
    categoryLabel: "Website Simple LMS & Portal Beasiswa",
    image: "/portfolio/lentera-bangsa.png?v=2",
    link: "https://beasiswalenterabangsa.site/",
    featured: false
  },
  {
    id: "indosat-hifi",
    categoryKey: "bisnis",
    title: "INDOSAT HIFI",
    categoryLabel: "Website Landing Page Marketing WiFi",
    image: "/portfolio/indosat-hifi.jpg",
    link: "",
    featured: false
  },
  {
    id: "ub-virtual-tour",
    categoryKey: "aplikasi",
    title: "UB VIRTUAL TOUR 360°",
    categoryLabel: "Website Virtual Reality Tour Kampus",
    image: "/portfolio/ub-virtual-tour.jpg?v=2",
    link: "",
    featured: false
  },
  {
    id: "hafizh-dev",
    categoryKey: "profil",
    title: "HAFIZH.DEV",
    categoryLabel: "Website Portofolio & Personal Brand",
    image: "/portfolio/hafizh-dev.png",
    link: "https://hafizh.me",
    featured: false
  }
];

export const FAQS = [
  {
    q: "Berapa lama proses pembuatan sebuah website?",
    a: "Tergantung paket yang dipilih. Landing page acara kampus atau UMKM sederhana selesai dalam 3–7 hari kerja. Website company profile komprehensif memakan waktu 7–14 hari kerja, dan sistem kustom sekitar 2–4 minggu."
  },
  {
    q: "Bagaimana cara DPS'C menjamin transparansi pengerjaan?",
    a: "Anda akan mendapatkan tautan staging preview real-time. Tim kami rutin membagikan log pembaruan fitur, sehingga Anda bisa melihat setiap progres tahap demi tahap tanpa rasa cemas."
  },
  {
    q: "Apakah kami bisa meminta revisi jika hasil belum pas?",
    a: "Tentu saja! Pendekatan kami fleksibel dan bersahabat. Setiap paket mencakup kuota revisi yang jelas, dan kami mengutamakan kepuasan Anda sebelum website diluncurkan secara resmi."
  },
  {
    q: "Bagaimana skema pembayarannya?",
    a: "Kami menggunakan skema aman dan transparan: Down Payment (DP) 30% - 50% di awal setelah brief disepakati, dan sisa pelunasan dibayarkan setelah Anda meninjau hasil staging dan website siap diluncurkan."
  },
  {
    q: "Apakah sudah termasuk domain (.com, .id) dan hosting?",
    a: "Kami dapat membantu pengurusan pembelian domain dan konfigurasi hosting cepat berbiaya hemat (atau gratis di platform modern seperti Vercel/Netlify untuk website statis), sehingga Anda tidak pusing urusan teknis."
  }
];
