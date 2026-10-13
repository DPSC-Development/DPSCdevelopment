import React, { useState, useEffect } from 'react';
import { Check, ArrowRight, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

export default function ContactSection({ prefilledPackage, prefilledProject }) {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    serviceType: '',
    packageType: '',
    description: '',
    honeypot: '',
  });

  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' });

  useEffect(() => {
    if (prefilledPackage) {
      setFormData((prev) => ({
        ...prev,
        packageType: prefilledPackage,
        description: prev.description || `Halo DPS'C, saya tertarik memesan atau konsultasi mengenai ${prefilledPackage}.`,
      }));
    }
  }, [prefilledPackage]);

  useEffect(() => {
    if (prefilledProject) {
      setFormData((prev) => ({
        ...prev,
        description: `Halo DPS'C, saya tertarik dengan portofolio "${prefilledProject}" dan ingin membuat website serupa.`,
      }));
    }
  }, [prefilledProject]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.honeypot) return;

    if (!formData.name.trim() || !formData.contact.trim() || !formData.description.trim()) {
      setFormStatus({ state: 'error', message: 'Mohon isi Nama, Kontak, dan Deskripsi kebutuhan.' });
      return;
    }

    setFormStatus({ state: 'loading', message: 'Mengirimkan pesan brief...' });

    setTimeout(() => {
      setFormStatus({
        state: 'success',
        message: 'Brief berhasil dikirim! Tim developer DPS\'C akan segera menghubungi Anda.',
      });
      setFormData({
        name: '',
        contact: '',
        serviceType: '',
        packageType: '',
        description: '',
        honeypot: '',
      });
    }, 700);
  };

  const handleDirectWhatsApp = () => {
    const text = `Halo tim DPS'C!%0A%0ANama: ${encodeURIComponent(formData.name || 'Calon Klien')}%0AKontak: ${encodeURIComponent(formData.contact || '-')}%0ALayanan: ${encodeURIComponent(formData.serviceType || '-')}%0APaket: ${encodeURIComponent(formData.packageType || '-')}%0A%0ABrief Kebutuhan:%0A${encodeURIComponent(formData.description || 'Saya ingin konsultasi pembuatan website.')}`;
    window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <section id="kontak" className="section-padding" style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3.5rem',
            alignItems: 'start',
          }}
          className="contact-layout"
        >
          {/* Left Column: Headline, Benefits, & Black WhatsApp Box */}
          <div>
            <div className="section-tag" style={{ marginBottom: '0.75rem' }}>
              <span>LANGKAH AWAL</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15, marginBottom: '1.25rem' }}>
              MULAI DISKUSI PROYEK ANDA HARI INI
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.65, marginBottom: '2rem', maxWidth: '520px' }}>
              Langkah pertama tidak harus rumit. Konsultasikan ide atau kendala web Anda secara gratis. Tim DPS'C siap memberikan estimasi biaya dan waktu yang transparan.
            </p>

            {/* 3 Benefits with Lime Check Icon */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: 'var(--color-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', flexShrink: 0 }}>
                  <Check size={14} strokeWidth={3} />
                </div>
                <span style={{ fontSize: '0.925rem', fontWeight: 650, color: 'var(--color-navy)' }}>
                  Respon cepat dalam maksimal 1x24 jam kerja
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: 'var(--color-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', flexShrink: 0 }}>
                  <Check size={14} strokeWidth={3} />
                </div>
                <span style={{ fontSize: '0.925rem', fontWeight: 650, color: 'var(--color-navy)' }}>
                  Bebas konsultasi tanpa komitmen awal mengikat
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: 'var(--color-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', flexShrink: 0 }}>
                  <Check size={14} strokeWidth={3} />
                </div>
                <span style={{ fontSize: '0.925rem', fontWeight: 650, color: 'var(--color-navy)' }}>
                  Penawaran transparan sesuai skala kebutuhan
                </span>
              </div>
            </div>

            {/* Black WhatsApp Box matching reference */}
            <div
              style={{
                backgroundColor: 'var(--color-navy)',
                borderRadius: 'var(--radius-md)',
                padding: '1.75rem',
                color: '#FFFFFF',
                maxWidth: '460px',
              }}
            >
              <h4 style={{ fontSize: '1.05rem', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                Lebih suka mengobrol santai?
              </h4>
              <p style={{ fontSize: '0.875rem', color: '#94A3B8', marginBottom: '1.25rem', lineHeight: 1.5 }}>
                Langsung terhubung dengan developer kami via WhatsApp.
              </p>
              <button
                onClick={handleDirectWhatsApp}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.75rem', fontSize: '0.85rem' }}
              >
                <MessageCircle size={17} />
                CHAT WHATSAPP SEKARANG
              </button>
            </div>
          </div>

          {/* Right Column: Brief Form matching reference */}
          <div
            className="card"
            style={{
              padding: '2.25rem',
              border: '1.5px solid var(--color-border)',
              backgroundColor: 'var(--color-bg)',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              FORMULIR BRIEF KEBUTUHAN
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '1.75rem' }}>
              Isi form singkat di bawah ini dan kami akan membalas via WhatsApp atau email.
            </p>

            {formStatus.state === 'success' && (
              <div style={{ padding: '0.85rem 1rem', backgroundColor: 'var(--color-lime-light)', border: '1px solid var(--color-lime)', borderRadius: 'var(--radius-xs)', marginBottom: '1.25rem', fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-navy)' }}>
                {formStatus.message}
              </div>
            )}

            {formStatus.state === 'error' && (
              <div style={{ padding: '0.85rem 1rem', backgroundColor: '#FEE2E2', border: '1px solid #EF4444', borderRadius: 'var(--radius-xs)', marginBottom: '1.25rem', fontSize: '0.875rem', color: '#991B1B' }}>
                {formStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <input type="text" name="honeypot" value={formData.honeypot} onChange={handleChange} style={{ display: 'none' }} tabIndex="-1" />

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 750, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                    NAMA LENGKAP / BRAND *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Contoh: Zahwan / Toko Makmur"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 0.95rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-surface)',
                      outline: 'none',
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 750, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                    NO. WHATSAPP / EMAIL *
                  </label>
                  <input
                    type="text"
                    name="contact"
                    placeholder="08123456789 atau email@domain.com"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem 0.95rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-surface)',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 750, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  PILIHAN LAYANAN
                </label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.75rem 0.95rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                    outline: 'none',
                  }}
                >
                  <option value="">Pilih Jenis Layanan Spesifik</option>
                  <option value="Landing Page & Konversi Cepat">Landing Page & Konversi Cepat (3-7 Hari)</option>
                  <option value="Company Profile Modern & Instansi">Company Profile Modern & Instansi (7-14 Hari)</option>
                  <option value="Sistem Pemesanan & Inventory Ringan">Sistem Pemesanan & Inventory Ringan</option>
                  <option value="Rebranding Digital & Web Modern">Rebranding Digital & Web Modern</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 750, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  PILIHAN PAKET INVESTASI
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.5rem' }}>
                  {['Starter Kampus', 'Business Growth', 'Enterprise'].map((pkg) => (
                    <button
                      type="button"
                      key={pkg}
                      onClick={() => setFormData({ ...formData, packageType: pkg })}
                      style={{
                        padding: '0.55rem',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        borderRadius: 'var(--radius-xs)',
                        border: formData.packageType === pkg ? '1.5px solid var(--color-navy)' : '1px solid var(--color-border)',
                        backgroundColor: formData.packageType === pkg ? 'var(--color-lime)' : 'var(--color-surface)',
                        color: 'var(--color-navy)',
                      }}
                    >
                      {pkg}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 750, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  CERITAKAN KEBUTUHAN PROYEK ANDA *
                </label>
                <textarea
                  name="description"
                  rows="3"
                  placeholder="Jelaskan tujuan website, deadline pengerjaan, atau referensi desain..."
                  value={formData.description}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem 0.95rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.85rem', fontSize: '0.88rem' }}
              >
                KIRIMKAN BRIEF PROYEK SAYA
                <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .contact-layout {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
