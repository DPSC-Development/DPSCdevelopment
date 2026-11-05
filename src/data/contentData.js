// Data Terstruktur Website DPS'C (Development Per Second Creator)

export const BRAND_INFO = {
  name: "DPS'C",
  fullName: "Development Per Second Creator",
  tagline: "Mitra Pertumbuhan Digital & Pengembang Website Modern",
  headline: "Bangun Kehadiran Digital yang Kredibel, Cepat, dan Transparan.",
  subheadline: "Kami membantu organisasi kampus, UMKM, instansi, dan personal mewujudkan website berkinerja tinggi dengan transparansi progres pengerjaan real-time.",
  email: "dpsc.webdev@gmail.com",
  whatsappNumber: "6281234567890", // Ganti dengan nomor resmi
  whatsappDisplay: "+62 812-3456-7890",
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
    name: "Darren",
    role: "Project Manager (PM)",
    specialty: "Project Management, Client Success, Agile Timeline",
    bio: "Mengawal timeline proyek, koordinasi kebutuhan klien, serta memastikan setiap tahap pengembangan berjalan tepat waktu, terukur, dan transparan.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    placeholderBg: "#DCE3E6",
    initials: "DR",
    socials: {
      linkedin: "https://linkedin.com/in/darren-dpsc",
      facebook: "https://facebook.com/darren",
      instagram: "https://instagram.com/darren",
      email: "mailto:darren@dpsc.dev"
    }
  },
  {
    name: "Zahwan",
    role: "UI/UX Designer & Content Coordinator",
    specialty: "User Experience, Visual Geometry, Brand Identity",
    bio: "Fokus merancang antarmuka yang berani, human-centric, dan memastikan setiap copywriting berbicara langsung ke kebutuhan klien.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    placeholderBg: "#E0E3B6",
    initials: "ZW",
    socials: {
      linkedin: "https://linkedin.com/in/zahwan-dpsc",
      facebook: "https://facebook.com/zahwan",
      instagram: "https://instagram.com/zahwan",
      email: "mailto:zahwan@dpsc.dev"
    }
  },
  {
    name: "Hafiz",
    role: "Front-end Engineer & Creative Technologist",
    specialty: "React, Three.js, Interactive Animations, Performance",
    bio: "Menghidupkan desain menjadi pengalaman web yang cepat, responsif di segala layar, serta menghadirkan interaktivitas visual 3D yang berkesan.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    placeholderBg: "#D9DA16",
    initials: "HF",
    socials: {
      linkedin: "https://linkedin.com/in/hafiz-dpsc",
      facebook: "https://facebook.com/hafiz",
      instagram: "https://instagram.com/hafiz",
      email: "mailto:hafiz@dpsc.dev"
    }
  },
  {
    name: "Fatur",
    role: "Back-end Engineer & Cloud Deployment",
    specialty: "API Architecture, Node.js, Cloud Hosting, System Security",
    bio: "Memastikan fondasi server andal, data aman, pengiriman form tanpa celah, dan infrastruktur deployment yang selalu stabil.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    placeholderBg: "#BDC4A7",
    initials: "FT",
    socials: {
      linkedin: "https://linkedin.com/in/fatur-dpsc",
      facebook: "https://facebook.com/fatur",
      instagram: "https://instagram.com/fatur",
      email: "mailto:fatur@dpsc.dev"
    }
  }
];

export const PORTFOLIO_PROJECTS = [
  {
    id: "bem-fest",
    title: "Festival Musik & Expo Kampus",
    year: "2024",
    link: "",
    client: "BEM Universitas Nusantara",
    category: "Organisasi Kampus",
    categoryKey: "kampus",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80",
    summary: "Website resmi penjualan tiket presale, jadwal panggung interaktif, dan panduan expo dengan traffic 12.000+ pengunjung unik.",
    problem: "Panitia kesulitan mengelola pendaftaran manual via Google Form yang sering crash dan data duplikat.",
    solution: "DPS'C membangun landing page responsif dengan integrasi tiket digital dan verifikasi barcode instan.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Spreadsheet API"],
    results: "Tiket presale ludes dalam 48 jam, zero downtime saat peak registration.",
    featured: true
  },
  {
    id: "kopi-seduh",
    title: "Kopi Seduh Nusantara",
    year: "2024",
    link: "",
    client: "UMKM Roastery & Coffee Shop",
    category: "UMKM",
    categoryKey: "umkm",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80",
    summary: "Landing page katalog biji kopi specialty dengan pemesanan cepat langsung terhubung ke WhatsApp Barista.",
    problem: "Katalog menu di Instagram sulit dibaca di HP dan minim info ketersediaan stok rasa.",
    solution: "Katalog berbasis web instan dengan filter karakter rasa (fruity, chocolatey) dan tombol checkout otomatis.",
    technologies: ["React", "CSS Grid", "WhatsApp Gateway", "Plausible Analytics"],
    results: "Peningkatan pemesanan kopi bubuk kemasan sebesar 165% dalam 1 bulan.",
    featured: true
  },
  {
    id: "sinergi-logistik",
    title: "PT Sinergi Mandiri Logistik",
    year: "2023",
    link: "",
    client: "Instansi Ekspedisi Kargo",
    category: "Instansi & Bisnis",
    categoryKey: "instansi",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    summary: "Company profile modern korporat dengan sistem tracking nomor resi pengiriman dan form penawaran korporat.",
    problem: "Website lama tampak usang di tahun 2010-an dan tidak responsif saat dibuka mitra dari smartphone.",
    solution: "Desain ulang modern bernuansa tegas, sistem pelacakan paket cepat, dan halaman legalitas yang rapi.",
    technologies: ["React", "Express.js", "PostgreSQL", "Tailwind"],
    results: "Skor Lighthouse mencapai 96, konversi permohonan tender instansi naik 40%.",
    featured: true
  },
  {
    id: "aura-glow",
    title: "Aura Glow Natural Skincare",
    year: "2023",
    link: "",
    client: "Brand Perawatan Kulit Lokal",
    category: "UMKM",
    categoryKey: "umkm",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    summary: "Showcase produk skincare organik dengan edukasi tipe kulit dan rekomendasi produk personal.",
    problem: "Konsumen bingung memilih produk yang cocok untuk masalah kulit mereka.",
    solution: "Interactive quiz sederhana yang merekomendasikan paket produk sesuai masalah kulit.",
    technologies: ["React", "Vite", "Framer Motion", "CSS Custom"],
    results: "Durasi rata-rata pengunjung di halaman mencapai 3 menit 20 detik.",
    featured: false
  },
  {
    id: "himpunan-infor",
    title: "Portal Himpunan Mahasiswa IT",
    year: "2024",
    link: "",
    client: "Himpunan Mahasiswa Informatika",
    category: "Organisasi Kampus",
    categoryKey: "kampus",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    summary: "Hub terpusat untuk repositori modul belajar mahasiswa, info magang, dan pendaftaran anggota baru.",
    problem: "Informasi himpunan tersebar di berbagai tautan Google Drive yang sulit diakses rapi.",
    solution: "Website terstruktur dengan arsip dokumen tersaring dan kalender kegiatan organisasi.",
    technologies: ["React", "Vite", "Tailwind", "LocalStorage"],
    results: "Diakses aktif oleh lebih dari 800 mahasiswa setiap semester.",
    featured: false
  },
  {
    id: "dr-hendra",
    title: "Personal Branding Dr. Hendra Pratama",
    year: "2023",
    link: "",
    client: "Spesialis Bedah & Konsultan Kesehatan",
    category: "Personal Branding",
    categoryKey: "personal",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    summary: "Website portofolio profesional dokter spesialis, jadwal praktik rumah sakit, dan artikel edukasi kesehatan.",
    problem: "Pasien kesulitan mencari jadwal praktik dan informasi konsultasi privat.",
    solution: "Satu halaman berwibawa dan bersih dengan integrasi jadwal klinik dan tombol appointment.",
    technologies: ["React", "Vanilla CSS", "SEO Meta Tags"],
    results: "Peringkat #1 Google untuk pencarian dokter spesialis di wilayah terkait.",
    featured: false
  },
  {
    id: "apex-streetwear",
    title: "Apex Urban Apparel",
    year: "2024",
    link: "",
    client: "Brand Fashion & Clothing Line",
    category: "UMKM",
    categoryKey: "umkm",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80",
    summary: "Lookbook interaktif bergaya brutalist-modern dengan katalog drop koleksi terbatas tiap bulan.",
    problem: "Brand butuh identitas visual yang edgy agar menonjol di antara brand pakaian sejenis.",
    solution: "Desain layout berani dengan tipografi tebal, animasi micro-interaction, dan preview 360 produk.",
    technologies: ["React", "Three.js", "Tailwind", "WhatsApp Integration"],
    results: "Tingkat konversi pembeli generasi muda meningkat drastis.",
    featured: false
  },
  {
    id: "lestari-furniture",
    title: "Lestari Jati Living",
    year: "2022",
    link: "",
    client: "Produsen Mebel Kayu Ekspor",
    category: "Instansi & Bisnis",
    categoryKey: "instansi",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
    summary: "Showroom digital furnitur kayu jati untuk pembeli luar negeri dan pasar domestik premium.",
    problem: "Katalog PDF tebal menyulitkan klien luar negeri untuk melihat detail tekstur dan dimensi mebel.",
    solution: "Galeri foto resolusi tinggi dengan spesifikasi kayu bersertifikat dan form penawaran kargo.",
    technologies: ["React", "Vite", "Modern CSS", "Cloudinary"],
    results: "Mendapatkan 15+ permintaan penawaran ekspor dalam kuartal pertama.",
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
