import React, { useEffect, useState } from 'react';
import { Check, Database, Edit3, Plus, RefreshCw, Star, Trash2, X } from 'lucide-react';
import {
  createPackage,
  deletePackage,
  fetchAllPackagesAdmin,
  seedDefaultPackages,
  updatePackage,
} from '../../services/packagesService';

const EMPTY_FORM = {
  id: '',
  category: '',
  name: '',
  desc: '',
  price: '',
  period: '/proyek',
  featuresText: '',
  btnText: 'PILIH PAKET',
  order: 1,
  highlight: false,
  isActive: true,
};

const inputStyle = {
  width: '100%',
  padding: '0.6rem 0.85rem',
  backgroundColor: 'var(--color-bg)',
  border: '1.5px solid var(--color-border)',
  borderRadius: 'var(--radius-xs)',
  fontSize: '0.88rem',
  color: 'var(--color-navy)',
  outline: 'none',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.75rem',
  fontWeight: 800,
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'var(--color-navy)',
  marginBottom: '0.35rem',
};

export default function AdminPackagesTab() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [feedback, setFeedback] = useState(null);

  const loadPackages = async () => {
    setLoading(true);
    try {
      const items = await fetchAllPackagesAdmin();
      setPackages(items);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal memuat daftar paket.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchAllPackagesAdmin()
      .then((items) => {
        if (active) setPackages(items);
      })
      .catch((err) => {
        if (active) setFeedback({ type: 'error', text: err.message || 'Gagal memuat daftar paket.' });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, order: packages.length + 1 });
  };

  const handleEdit = (pkg) => {
    setEditingId(pkg.id);
    setForm({
      id: pkg.id,
      category: pkg.category || '',
      name: pkg.name || '',
      desc: pkg.desc || '',
      price: pkg.price || '',
      period: pkg.period || '',
      featuresText: Array.isArray(pkg.features) ? pkg.features.join('\n') : '',
      btnText: pkg.btnText || 'PILIH PAKET',
      order: pkg.order ?? 1,
      highlight: Boolean(pkg.highlight),
      isActive: pkg.isActive !== false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const features = form.featuresText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    if (!form.name.trim() || !form.price.trim() || features.length === 0) {
      setFeedback({ type: 'error', text: 'Nama paket, harga, dan minimal 1 fitur wajib diisi.' });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        features,
        order: Number(form.order) || 1,
      };

      if (editingId) {
        await updatePackage(editingId, payload);
        setFeedback({ type: 'success', text: `Paket "${form.name}" berhasil diperbarui.` });
      } else {
        await createPackage(payload);
        setFeedback({ type: 'success', text: `Paket "${form.name}" berhasil ditambahkan.` });
      }
      await loadPackages();
      resetForm();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan paket.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (pkg) => {
    if (!window.confirm(`Hapus paket "${pkg.name}" dari database?`)) return;
    setFeedback(null);
    try {
      await deletePackage(pkg.id);
      if (editingId === pkg.id) resetForm();
      setFeedback({ type: 'success', text: `Paket "${pkg.name}" dihapus.` });
      await loadPackages();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menghapus paket.' });
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    setFeedback(null);
    try {
      await seedDefaultPackages();
      setFeedback({ type: 'success', text: '3 paket default DPS\'C berhasil dimasukkan ke Firestore.' });
      await loadPackages();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal seed paket awal.' });
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2rem' }}>
      {feedback && (
        <div
          style={{
            padding: '0.85rem 1.15rem',
            borderRadius: 'var(--radius-xs)',
            border: `1.5px solid ${feedback.type === 'error' ? '#B91C1C' : 'var(--color-navy)'}`,
            backgroundColor: feedback.type === 'error' ? '#FEF2F2' : 'var(--color-lime-light)',
            color: feedback.type === 'error' ? '#991B1B' : 'var(--color-navy)',
            fontSize: '0.88rem',
            fontWeight: 700,
          }}
        >
          {feedback.text}
        </div>
      )}

      {/* Package Form */}
      <form
        onSubmit={handleSubmit}
        className="card"
        style={{ backgroundColor: 'var(--color-surface)', padding: '1.75rem' }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1.5rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--color-border)',
          }}
        >
          <h2 style={{ fontSize: '1.15rem', textTransform: 'uppercase' }}>
            {editingId ? `Edit Paket: ${form.name}` : 'Tambah Paket Investasi Baru'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: 'var(--color-text-secondary)',
              }}
            >
              <X size={15} /> BATAL EDIT
            </button>
          )}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '1rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <label style={labelStyle}>Nama Paket *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Contoh: Paket Company Profile"
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Label Kategori *</label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="Contoh: PRO / BISNIS & INSTANSI"
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Harga *</label>
            <input
              type="text"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="Contoh: Rp 2.000.000"
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Periode / Keterangan Harga</label>
            <input
              type="text"
              value={form.period}
              onChange={(e) => setForm({ ...form, period: e.target.value })}
              placeholder="Contoh: /proyek atau - Your Price"
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Teks Tombol CTA *</label>
            <input
              type="text"
              value={form.btnText}
              onChange={(e) => setForm({ ...form, btnText: e.target.value })}
              placeholder="Contoh: PILIH PAKET COMPANY PROFILE"
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Urutan Tampil</label>
            <input
              type="number"
              min={1}
              max={999}
              value={form.order}
              onChange={(e) => setForm({ ...form, order: e.target.value })}
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={labelStyle}>Deskripsi Singkat *</label>
          <textarea
            rows={2}
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
            placeholder="Jelaskan target pengguna dan keunggulan utama paket..."
            style={{ ...inputStyle, resize: 'vertical' }}
            required
          />
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={labelStyle}>Daftar Fitur (1 baris = 1 poin fitur) *</label>
          <textarea
            rows={5}
            value={form.featuresText}
            onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
            placeholder={'1 Halaman Web Responsif & Cepat\nHosting Aktif Selama 1 Tahun\nDomain (.my.id / .biz.id) Selama 1 Tahun'}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.55 }}
            required
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.highlight}
                onChange={(e) => setForm({ ...form, highlight: e.target.checked })}
              />
              <span>Tandai "Paling Banyak Dipilih"</span>
            </label>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              <span>Aktif di Halaman Publik</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary"
            style={{ padding: '0.7rem 1.4rem', fontSize: '0.82rem' }}
          >
            {editingId ? <Check size={16} /> : <Plus size={16} />}
            <span>{saving ? 'MENYIMPAN...' : editingId ? 'SIMPAN PERUBAHAN' : 'TAMBAH PAKET'}</span>
          </button>
        </div>
      </form>

      {/* Packages List */}
      <div className="card" style={{ backgroundColor: 'var(--color-surface)', padding: '1.75rem' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <h3 style={{ fontSize: '1.05rem', textTransform: 'uppercase' }}>
            Daftar Paket di Firestore ({packages.length})
          </h3>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {packages.length === 0 && !loading && (
              <button
                type="button"
                onClick={handleSeed}
                disabled={seeding}
                className="btn btn-primary"
                style={{ padding: '0.5rem 1rem', fontSize: '0.76rem' }}
              >
                <Database size={14} />
                <span>{seeding ? 'MENGISI DATA...' : 'SEED 3 PAKET DEFAULT'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={loadPackages}
              className="btn btn-outline"
              style={{ padding: '0.5rem 0.9rem', fontSize: '0.76rem' }}
            >
              <RefreshCw size={14} />
              <span>REFRESH</span>
            </button>
          </div>
        </div>

        {loading ? (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Memuat data paket...</p>
        ) : packages.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Koleksi `packages` di Firestore masih kosong. Klik tombol <strong>SEED 3 PAKET DEFAULT</strong> di atas untuk langsung mengisi 3 paket awal DPS'C, lalu Anda bisa mengeditnya kapan saja.
          </p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem' }}>
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                style={{
                  border: `1.5px solid ${pkg.highlight ? 'var(--color-navy)' : 'var(--color-border)'}`,
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.25rem',
                  backgroundColor: 'var(--color-bg)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--color-text-secondary)' }}>
                      #{pkg.order} • {pkg.isActive !== false ? 'AKTIF' : 'NONAKTIF'}
                    </span>
                    {pkg.highlight && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                          backgroundColor: 'var(--color-lime)',
                          border: '1px solid var(--color-navy)',
                          borderRadius: '4px',
                          padding: '0.15rem 0.45rem',
                          fontSize: '0.65rem',
                          fontWeight: 800,
                        }}
                      >
                        <Star size={11} /> UNGGULAN
                      </span>
                    )}
                  </div>
                  <h4 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>{pkg.name}</h4>
                  <div style={{ fontWeight: 800, fontSize: '1.15rem', color: 'var(--color-navy)', marginBottom: '0.5rem' }}>
                    {pkg.price} <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-secondary)' }}>{pkg.period}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                    {pkg.desc}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    onClick={() => handleEdit(pkg)}
                    className="btn btn-outline"
                    style={{ flex: 1, padding: '0.5rem', fontSize: '0.76rem' }}
                  >
                    <Edit3 size={14} /> EDIT
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(pkg)}
                    style={{
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1.5px solid #DC2626',
                      color: '#DC2626',
                      fontWeight: 800,
                      fontSize: '0.76rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
