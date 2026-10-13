import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, X, Check, Award, Clock, Users, ShieldCheck, Zap } from 'lucide-react';

export default function PortfolioCatalogPage({ onBackToHome, onConsultWithProject }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const stats = [
    { number: 'Teruji', label: 'Solusi Digital Terverifikasi' },
    { number: '99.4%', label: 'Client Satisfaction Index' },
    { number: '4.9 / 5.0', label: 'Rata-rata Rating Klien' },
    { number: '100%', label: 'On-Time Milestones Delivered' },
  ];

  const categories = [
    { key: 'all', label: 'SEMUA PROYEK' },
    { key: 'kampus', label: 'ORGANISASI KAMPUS' },
    { key: 'umkm', label: 'UMKM & KATALOG' },
    { key: 'instansi', label: 'COMPANY PROFILE & INSTANSI' },
    { key: 'sistem', label: 'WEB APP & SISTEM' },
  ];

  const catalogProjects = [
    {
      id: 'simfoni-kampus',
      categoryKey: 'kampus',
      tag: 'KAMPUS & EVENT • LIVE PLATFORM',
      title: 'SIMFONI KAMPUS 2026',
      client: 'FESTIVAL MUSIK & KEGIATAN MAHASISWA',
      desc: 'Membangun sistem tiket digital terpadu yang memuat jadwal panggung live, registrasi tenant, dan monitoring registrasi 2.500+ peserta.',
      result: 'Hasil: Menangani 2.500+ pendaftar tanpa gangguan server.',
      tech: ['React.js', 'Tailwind CSS', 'Express.js', 'QR Ticket Gen'],
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      problem: 'Sistem Google Form kewalahan menangani lonjakan pendaftaran serentak dari ribuan mahasiswa.',
      solution: 'DPS\'C membangun web tiket digital dengan antrian server terisolasi dan validasi QR code unik.',
    },
    {
      id: 'artisan-woodcraft',
      categoryKey: 'umkm',
      tag: 'UMKM & KATALOG • WHATSAPP SETUP',
      title: 'ARTISAN WOODCRAFT',
      client: 'STUDIO KATALOG & WHATSAPP CHECKOUT',
      desc: 'Transformasi katalog dari format lembaran fisik/PDF statis menjadi web interaktif dengan filter kategori dan checkout instan ke WhatsApp.',
      result: 'Hasil: Konversi order langsung naik 40% dalam 14 hari.',
      tech: ['React.js', 'Tailwind CSS', 'Cloudinary CDN', 'WhatsApp API'],
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      problem: 'Katalog PDF 50 halaman menyulitkan pembeli memilih ukuran dan varian finishing kayu mebel.',
      solution: 'Etalase web responsif dengan filter instan dan tombol pesan yang otomatis mencantumkan detail produk ke WhatsApp.',
    },
    {
      id: 'dinas-inovasi',
      categoryKey: 'instansi',
      tag: 'INSTANSI PUBLIK • OFFICIAL PORTAL',
      title: 'DINAS INOVASI DAERAH',
      client: 'PROFIL LEMBAGA & PUSAT INFORMASI DIGITAL',
      desc: 'Peremajaan website instansi formal dengan standar aksesibilitas WCAG 2.1, navigasi dokumen terstruktur, dan waktu muat di bawah 1.5 detik.',
      result: 'Hasil: Skor Google Lighthouse 99/100 (Excellent Rating).',
      tech: ['Next.js 14', 'Node.js API', 'PostgreSQL', 'Cloudflare CDN'],
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      problem: 'Website instansi lama lambat diakses dari smartphone dan tidak memenuhi regulasi aksesibilitas publik.',
      solution: 'Redesain bersih, arsitektur data modern, dan optimasi aset agar loading instan di jaringan mana pun.',
    },
    {
      id: 'kedai-kopi',
      categoryKey: 'umkm',
      tag: 'KULINER • ACTIVE SHOP',
      title: 'KEDAI KOPI KILAT',
      client: 'LANDING PAGE & DIRECT ORDER COFFEE',
      desc: 'Pengalaman memesan kopi secara cepat untuk UMKM pengelola coffee shop, dilengkapi menu promo 20+ varian biji kopi pilihan.',
      result: 'Hasil: 3.400+ order tercapai dalam bulan pertama (+65%).',
      tech: ['Vite & React', 'Tailwind CSS', 'Three.js 3D', 'PWA Ready'],
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      problem: 'Pelanggan sering membatalkan pesanan karena menu Instagram terlalu lambat dibalas manual.',
      solution: 'Web order mandiri yang terhubung ke printer barista dan chat konfirmasi WhatsApp otomatis.',
    },
    {
      id: 'bem-teknik',
      categoryKey: 'kampus',
      tag: 'ORGANISASI MAHASISWA • TERVERIFIKASI',
      title: 'BEM FAKULTAS TEKNIK',
      client: 'PORTAL RESMI AKADEMIK & EVENT',
      desc: 'Sistem repositori arsip materi akademik perkuliahan terpadu dan portal pendaftaran calon staf yang dapat diakses oleh 4.000 mahasiswa aktif.',
      result: 'Hasil: Registrasi 750+ pendaftar tuntas dalam 3 jam saja.',
      tech: ['React.js', 'Supabase REST', 'Google Sheet Sync', 'JWT Auth'],
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
      problem: 'Data pendaftar tercecer di berbagai link drive yang berulang kali meminta permission akses.',
      solution: 'Satu portal himpunan terpusat dengan sistem autentikasi email mahasiswa kampus.',
    },
    {
      id: 'nexa-studio',
      categoryKey: 'instansi',
      tag: 'PERSONAL & BRANDING • ESTETIK MODERN',
      title: 'NEXA STUDIO ARCHITECTURE',
      client: 'SHOWCASE PORTOFOLIO ARSITEK',
      desc: 'Showcase portofolio arsitektur premium dengan sentuhan visual minimalis bertipografi tebal dan resolusi foto ultra-tinggi yang teroptimasi tanpa loading lama.',
      result: 'Hasil: Kemenangan tender proyek komersial senilai 150jt.',
      tech: ['React.js', 'Vanilla CSS Grid', 'WebP Modern', 'Hosting Vercel'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      problem: 'Foto beresolusi 4K membuat website sebelumnya lambat dibuka oleh calon klien korporat.',
      solution: 'Implementasi adaptive image compression WebP dan lazy-loading dinamis berbasis viewport.',
    },
    {
      id: 'logistic-tracker',
      categoryKey: 'sistem',
      tag: 'WEB APP & SISTEM • ENTERPRISE SYSTEM',
      title: 'LOGISTIC TRACKER',
      client: 'SISTEM PELACAKAN PENGIRIMAN KARGO & EKSPEDISI',
      desc: 'Aplikasi internal pelacak status tracking armada kargo dengan real-time webhook update, kalkulator estimasi biaya kargo, dan laporan otomatis.',
      result: 'Hasil: Penghematan waktu operasional kurir hingga 55%.',
      tech: ['React PWA', 'Node.js', 'Redis Cache', 'Socket.io'],
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
      problem: 'Pelanggan terus-menerus menanyakan posisi armada logistik melalui pesan customer support.',
      solution: 'Dashboard pelacakan resi publik mandiri dan notifikasi otomatis setiap paket berpindah hub.',
    },
    {
      id: 'pesta-wirausaha',
      categoryKey: 'kampus',
      tag: 'KAMPUS & EVENT • EVENT SELESAI',
      title: 'PESTA WIRAUSAHA MUDA',
      client: 'EXPO MAHASISWA PRENEUR & KOMPETISI',
      desc: 'Protokol pendaftaran expo wirausaha inovasi mahasiswa, dilengkapi e-voting stan favorit pengunjung dan live announcement pemenang lomba.',
      result: 'Hasil: Terbit tiket untuk 1.800+ peserta dalam kurun 72 jam pertama.',
      tech: ['React.js', 'Tailwind CSS', 'Excel Edge', 'QR Barcode'],
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
      problem: 'Pemungutan suara stan terbaik menggunakan kertas manual rentan manipulasi dan lambat dihitung.',
      solution: 'Sistem voting berbasis kode token tiket yang langsung mentabulasi skor stan secara real-time.',
    },
  ];

  const workflowSteps = [
    {
      num: '01',
      title: 'DISKUSI & BRIEF',
      desc: 'Pembahasan sasaran bisnis, identifikasi target audiens, penetapan batasan teknis, serta penyusunan timeline pengerjaan yang transparan dan terukur.',
      duration: 'DURASI: 1 - 2 HARI KERJA',
    },
    {
      num: '02',
      title: 'WIREFRAME & DESAIN',
      desc: 'Pembuatan arsitektur informasi, wireframing komponen, serta desain interaktif modern dengan fokus pada kemudahan navigasi pengguna.',
      duration: 'DURASI: 3 - 5 HARI KERJA',
    },
    {
      num: '03',
      title: 'DEVELOPMENT CEPAT',
      desc: 'Pengkodean sistem arsitektur dengan stack modern. Klien mendapatkan tautan staging langsung untuk memantau progres harian secara nyata.',
      duration: 'DURASI: 5 - 10 HARI KERJA',
    },
    {
      num: '04',
      title: 'QA & DEPLOYMENT',
      desc: 'Uji performa lintas perangkat, optimasi SEO dasar, skenario stress-server pada waktu puncak, dokumentasi admin, dan pendampingan rilis.',
      duration: 'DURASI: 2 - 3 HARI KERJA',
    },
  ];

  const filteredProjects = catalogProjects.filter(
    (p) => selectedCategory === 'all' || p.categoryKey === selectedCategory
  );

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        {/* Top Header Section matching Reference */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          <div style={{ maxWidth: '680px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.3rem 0.8rem',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xs)',
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'var(--color-navy)',
                marginBottom: '1rem',
                letterSpacing: '0.04em',
              }}
            >
              <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--color-lime)', borderRadius: '2px', display: 'inline-block' }} />
              PORTFOLIO DATABASE • REKAYASA DIGITAL DPS'C
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)',
                fontWeight: 800,
                color: 'var(--color-navy)',
                lineHeight: 1.12,
                letterSpacing: '-0.035em',
                marginBottom: '1.25rem',
                textTransform: 'uppercase',
              }}
            >
              GALERI KARYA &{' '}
              <span className="highlight-lime" style={{ margin: '0.1rem 0' }}>
                STUDI KASUS
              </span><br />
              DPS'C
            </h1>

            <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
              Jelajahi berbagai solusi digital presisi tinggi yang telah kami rancang dan bangun untuk organisasi kampus, UMKM, instansi pemerintah, dan personal branding modern.
            </p>
          </div>

          {/* Right box matching reference */}
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1.5px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem 1.5rem',
              maxWidth: '320px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: 'var(--color-lime)' }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase' }}>
                SKOR KECEPATAN TINGGI
              </span>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Zero latency, responsive, modern tech stack.
            </p>
          </div>
        </div>

        {/* 4 Metrics Cards Grid matching Reference */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3.5rem',
          }}
        >
          {stats.map((s, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.25rem', fontWeight: 800, color: 'var(--color-navy)', lineHeight: 1, marginBottom: '0.45rem' }}>
                  {s.number}
                </div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                  {s.label}
                </div>
              </div>

              <div
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--color-lime)',
                  border: '1px solid var(--color-navy)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-navy)',
                }}
              >
                <Zap size={14} />
              </div>
            </div>
          ))}
        </div>

        {/* Category Filter Tabs matching Reference */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.85rem', letterSpacing: '0.04em' }}>
            KATEGORI REKAYASA WEB:
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {categories.map((c) => {
              const isActive = selectedCategory === c.key;
              return (
                <button
                  key={c.key}
                  onClick={() => setSelectedCategory(c.key)}
                  style={{
                    padding: '0.55rem 1rem',
                    fontSize: '0.78rem',
                    fontWeight: 750,
                    borderRadius: 'var(--radius-xs)',
                    letterSpacing: '0.04em',
                    backgroundColor: isActive ? 'var(--color-navy)' : 'var(--color-surface)',
                    color: isActive ? '#FFFFFF' : 'var(--color-navy)',
                    border: isActive ? '1.5px solid var(--color-navy)' : '1px solid var(--color-border)',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Project Grid Cards matching Reference */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '1.75rem',
            marginBottom: '5rem',
          }}
        >
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="card"
              style={{
                padding: 0,
                overflow: 'hidden',
                backgroundColor: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Photo Mockup Frame */}
                <div style={{ position: 'relative', height: '220px', backgroundColor: '#E2E5DC', overflow: 'hidden' }}>
                  <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(12, 20, 26, 0.92)',
                      color: '#FFFFFF',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-xs)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {p.tag}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '12px',
                      right: '12px',
                      backgroundColor: 'rgba(255, 255, 255, 0.92)',
                      color: 'var(--color-navy)',
                      fontSize: '0.68rem',
                      fontWeight: 750,
                      padding: '0.2rem 0.55rem',
                      borderRadius: 'var(--radius-xs)',
                    }}
                  >
                    Tahun 2026
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                    {p.title}
                  </h3>
                  <div style={{ fontSize: '0.72rem', fontWeight: 750, color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                    {p.client}
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                    {p.desc}
                  </p>

                  {/* Result Box matching Reference */}
                  <div
                    style={{
                      backgroundColor: 'var(--color-lime-light)',
                      border: '1px solid var(--color-lime)',
                      borderRadius: 'var(--radius-xs)',
                      padding: '0.65rem 0.85rem',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <span style={{ fontSize: '0.825rem', fontWeight: 750, color: 'var(--color-navy)', lineHeight: 1.4, display: 'block' }}>
                      {p.result}
                    </span>
                  </div>

                  {/* Tech Badges */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.5rem' }}>
                    {p.tech.map((t, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.55rem',
                          backgroundColor: 'var(--color-bg)',
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-xs)',
                          color: 'var(--color-navy)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2 Bottom Buttons matching Reference */}
              <div
                style={{
                  padding: '1rem 1.5rem',
                  borderTop: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '0.75rem',
                }}
              >
                <button
                  onClick={() => setActiveModalProject(p)}
                  className="btn btn-outline"
                  style={{ padding: '0.55rem 0.75rem', fontSize: '0.78rem' }}
                >
                  DETAIL STUDI
                </button>

                <button
                  onClick={() => onConsultWithProject(p.title)}
                  className="btn btn-primary"
                  style={{ padding: '0.55rem 0.75rem', fontSize: '0.78rem' }}
                >
                  LIVE DEMO
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Workflow Section matching Reference (ALUR KERJA PRESISI DPS'C) */}
        <div style={{ marginBottom: '5.5rem' }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', marginBottom: '0.45rem' }}>
              STANDAR REKAYASA PRESISI
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem' }}>
              <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.75rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15 }}>
                ALUR KERJA PRESISI DPS'C
              </h2>
              <p style={{ maxWidth: '440px', color: 'var(--color-text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                Bagaimana kami mengeksekusi spesifikasi web menjadi solusi yang tangkas, terukur, dan bebas drama teknis dalam 4 tahap terukur.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                style={{
                  backgroundColor: 'var(--color-surface)',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-lime)', lineHeight: 1, marginBottom: '1.25rem' }}>
                    {step.num}
                  </div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                    {step.desc}
                  </p>
                </div>

                <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--color-border)', fontSize: '0.68rem', fontWeight: 800, color: 'var(--color-navy)', letterSpacing: '0.04em' }}>
                  {step.duration}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Big Dark CTA Banner matching Reference */}
        <div
          style={{
            backgroundColor: 'var(--color-navy)',
            borderRadius: 'var(--radius-md)',
            padding: 'clamp(2.5rem, 5vw, 4rem)',
            color: '#FFFFFF',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2.5rem',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'var(--color-lime)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.75rem',
              }}
            >
              SIAP MEMULAI KARYA TERBAIK?
            </span>

            <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', textTransform: 'uppercase', lineHeight: 1.2, marginBottom: '1rem', color: '#FFFFFF' }}>
              PUNYA IDE PROYEK SERUPA ATAU INGIN SOLUSI KHUSUS UNTUK ORGANISASI & BISNIS ANDA?
            </h2>

            <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1.75rem' }}>
              Diskusikan kebutuhan spesifik Anda bersama tim engineer & desainer DPS'C hari ini. Dapatkan estimasi proposal opsional, estimasi biaya transparan, serta jaminan ketepatan waktu.
            </p>

            {/* 3 Checkmarks */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.85rem', fontWeight: 650, color: '#E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Check size={16} color="var(--color-lime)" strokeWidth={3} />
                <span>Tanpa komitmen awal</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Check size={16} color="var(--color-lime)" strokeWidth={3} />
                <span>Audit website gratis</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Check size={16} color="var(--color-lime)" strokeWidth={3} />
                <span>Penyusunan brief transparan</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', minWidth: '280px' }}>
            <button
              onClick={() => onConsultWithProject('Katalog Proyek Terpilih')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 1.6rem', fontSize: '0.88rem', textAlign: 'center' }}
            >
              KONSULTASIKAN PROYEK SEKARANG
              <ArrowRight size={17} />
            </button>

            <button
              onClick={onBackToHome}
              className="btn btn-outline"
              style={{ padding: '0.85rem 1.6rem', fontSize: '0.88rem', color: '#FFFFFF', backgroundColor: 'transparent', borderColor: '#334155' }}
            >
              ← KEMBALI KE BERANDA UTAMA
            </button>
          </div>
        </div>

        {/* Modal Detail Studi Kasus */}
        {activeModalProject && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              backgroundColor: 'rgba(12, 20, 26, 0.75)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
            onClick={() => setActiveModalProject(null)}
          >
            <div
              style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                maxWidth: '680px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                boxShadow: 'var(--shadow-frame)',
                border: '1.5px solid var(--color-navy)',
                position: 'relative',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ position: 'relative', height: '260px' }}>
                <img src={activeModalProject.image} alt={activeModalProject.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <button
                  onClick={() => setActiveModalProject(null)}
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-navy)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '2rem' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  {activeModalProject.client}
                </div>
                <h2 style={{ fontSize: '1.65rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
                  {activeModalProject.title}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
                  <div style={{ backgroundColor: 'var(--color-bg)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-xs)', border: '1px solid var(--color-border)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                      Tantangan Klien:
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                      {activeModalProject.problem}
                    </p>
                  </div>

                  <div style={{ backgroundColor: 'var(--color-surface-soft)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-xs)', border: '1px solid var(--color-border)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                      Solusi yang Dihadirkan DPS'C:
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-navy)', fontWeight: 600 }}>
                      {activeModalProject.solution}
                    </p>
                  </div>

                  <div style={{ backgroundColor: 'var(--color-lime-light)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-xs)', border: '1px solid var(--color-lime)' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                      Dampak Terukur:
                    </div>
                    <p style={{ fontSize: '0.925rem', color: 'var(--color-navy)', fontWeight: 750 }}>
                      🚀 {activeModalProject.result}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem' }}>
                  <button
                    onClick={() => {
                      const title = activeModalProject.title;
                      setActiveModalProject(null);
                      onConsultWithProject(title);
                    }}
                    className="btn btn-primary"
                    style={{ flexGrow: 1 }}
                  >
                    Konsultasikan Proyek Serupa
                  </button>
                  <button onClick={() => setActiveModalProject(null)} className="btn btn-outline">
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
