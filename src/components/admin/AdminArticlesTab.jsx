import React, { useEffect, useRef, useState } from 'react';
import { Check, Edit3, ExternalLink, Image as ImageIcon, Link2, List, Plus, RefreshCw, Trash2, Upload, X } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  createArticle,
  deleteArticle,
  deleteArticleCover,
  estimateReadTime,
  fetchAllArticlesAdmin,
  formatTimestampId,
  slugifyArticleTitle,
  updateArticle,
  uploadArticleCover,
} from '../../services/articlesService';

const EMPTY_ARTICLE = {
  title: '',
  slug: '',
  category: ARTICLE_CATEGORIES[0],
  authorName: "Tim DPS'C",
  excerpt: '',
  content: '',
  coverImage: '',
  coverStoragePath: '',
  status: 'published',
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

export default function AdminArticlesTab() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [form, setForm] = useState(EMPTY_ARTICLE);
  const [feedback, setFeedback] = useState(null);
  const contentRef = useRef(null);

  const applyLineFormat = (prefix) => {
    const textarea = contentRef.current;
    const current = form.content;
    if (!textarea) return;

    const start = textarea.selectionStart ?? current.length;
    const end = textarea.selectionEnd ?? current.length;
    const lineStart = current.lastIndexOf('\n', Math.max(0, start - 1)) + 1;
    const rawLineEnd = current.indexOf('\n', end);
    const lineEnd = rawLineEnd === -1 ? current.length : rawLineEnd;

    const selectedLines = current.slice(lineStart, lineEnd).split('\n');
    const updatedLines = selectedLines.map((line) => {
      const stripped = line.replace(/^(#{1,5}|[-*])\s+/, '');
      return prefix ? `${prefix}${stripped}` : stripped;
    });

    const replaced = updatedLines.join('\n');
    const nextContent = `${current.slice(0, lineStart)}${replaced}${current.slice(lineEnd)}`;
    setForm((prev) => ({ ...prev, content: nextContent }));

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorPos = lineStart + replaced.length;
      textarea.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const insertLinkAtCursor = () => {
    const textarea = contentRef.current;
    const current = form.content;
    if (!textarea) return;

    const start = textarea.selectionStart ?? current.length;
    const end = textarea.selectionEnd ?? current.length;
    const selectedText = current.slice(start, end).trim();

    const rawUrl = window.prompt('Masukkan alamat link (contoh: rachmn.itch.io/rating-lima atau https://...)');
    if (!rawUrl || !rawUrl.trim()) return;

    const trimmedUrl = rawUrl.trim();
    const formattedUrl = /^https?:\/\//i.test(trimmedUrl) ? trimmedUrl : `https://${trimmedUrl}`;
    const insertion = selectedText ? `[${selectedText}](${formattedUrl})` : trimmedUrl;

    const nextContent = `${current.slice(0, start)}${insertion}${current.slice(end)}`;
    setForm((prev) => ({ ...prev, content: nextContent }));

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorPos = start + insertion.length;
      textarea.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const loadArticles = async () => {
    setLoading(true);
    try {
      const items = await fetchAllArticlesAdmin();
      setArticles(items);
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal memuat daftar artikel.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetchAllArticlesAdmin()
      .then((items) => {
        if (active) setArticles(items);
      })
      .catch((err) => {
        if (active) setFeedback({ type: 'error', text: err.message || 'Gagal memuat daftar artikel.' });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setEditingArticle(null);
    setSlugTouched(false);
    setForm(EMPTY_ARTICLE);
  };

  const handleTitleChange = (val) => {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: !editingArticle && !slugTouched ? slugifyArticleTitle(val) : prev.slug,
    }));
  };

  const handleUploadCover = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFeedback(null);
    setUploading(true);
    try {
      const oldPath = form.coverStoragePath;
      const { url, path } = await uploadArticleCover(file, form.slug || form.title);
      if (oldPath && oldPath !== path) {
        await deleteArticleCover(oldPath);
      }
      setForm((prev) => ({ ...prev, coverImage: url, coverStoragePath: path }));
      setFeedback({ type: 'success', text: 'Gambar cover berhasil dikompres dan siap disimpan.' });
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal mengunggah gambar cover.' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    setSlugTouched(true);
    setForm({
      title: article.title || '',
      slug: article.slug || article.id,
      category: article.category || ARTICLE_CATEGORIES[0],
      authorName: article.authorName || "Tim DPS'C",
      excerpt: article.excerpt || '',
      content: article.content || '',
      coverImage: article.coverImage || '',
      coverStoragePath: article.coverStoragePath || '',
      status: article.status || 'draft',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (form.title.trim().length < 3 || form.excerpt.trim().length < 10 || form.content.trim().length < 20) {
      setFeedback({
        type: 'error',
        text: 'Judul (min 3 karakter), description (min 10 karakter), dan isi artikel (min 20 karakter) wajib diisi.',
      });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        readTime: estimateReadTime(form.content),
      };

      if (editingArticle) {
        await updateArticle(editingArticle.slug || editingArticle.id, payload, editingArticle);
        setFeedback({ type: 'success', text: `Artikel "${form.title}" berhasil diperbarui.` });
      } else {
        const slug = await createArticle(payload);
        setFeedback({ type: 'success', text: `Artikel "${form.title}" berhasil dibuat (/artikel/${slug}).` });
      }
      await loadArticles();
      resetForm();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menyimpan artikel.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (article) => {
    if (!window.confirm(`Hapus artikel "${article.title}" secara permanen?`)) return;
    setFeedback(null);
    try {
      await deleteArticle(article.slug || article.id, article.coverStoragePath);
      if (editingArticle?.id === article.id) resetForm();
      setFeedback({ type: 'success', text: `Artikel "${article.title}" dihapus.` });
      await loadArticles();
    } catch (err) {
      setFeedback({ type: 'error', text: err.message || 'Gagal menghapus artikel.' });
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

      {/* Article Editor Form */}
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
            {editingArticle ? `Edit Artikel: ${editingArticle.title}` : 'Tulis Artikel Baru'}
          </h2>
          {editingArticle && (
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
            <label style={labelStyle}>Judul Artikel *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Contoh: 5 Alasan UMKM Butuh Website Company Profile"
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Slug URL {editingArticle ? '(Terkunci untuk SEO)' : '*'}</label>
            <input
              type="text"
              value={form.slug}
              disabled={Boolean(editingArticle)}
              onChange={(e) => {
                setSlugTouched(true);
                setForm({ ...form, slug: slugifyArticleTitle(e.target.value) });
              }}
              placeholder="5-alasan-umkm-butuh-website"
              style={{
                ...inputStyle,
                opacity: editingArticle ? 0.65 : 1,
              }}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Kategori *</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              style={inputStyle}
            >
              {ARTICLE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={labelStyle}>Penulis *</label>
            <input
              type="text"
              value={form.authorName}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
              placeholder="Tim DPS'C"
              style={inputStyle}
              required
            />
          </div>

          <div>
            <label style={labelStyle}>Status *</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              style={inputStyle}
            >
              <option value="published">Publish</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {/* Cover Upload / URL */}
        <div
          style={{
            marginBottom: '1rem',
            padding: '1rem',
            backgroundColor: 'var(--color-bg)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-xs)',
          }}
        >
          <label style={labelStyle}>Cover Artikel</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
            <label
              className="btn btn-outline"
              style={{
                padding: '0.55rem 1rem',
                fontSize: '0.78rem',
                cursor: uploading ? 'wait' : 'pointer',
              }}
            >
              <Upload size={14} />
              <span>{uploading ? 'MENGUNGGAH...' : 'UPLOAD GAMBAR'}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleUploadCover}
                disabled={uploading}
                style={{ display: 'none' }}
              />
            </label>

            <input
              type="text"
              value={form.coverImage.startsWith('data:image/') ? '' : form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value, coverStoragePath: '' })}
              placeholder={
                form.coverImage.startsWith('data:image/')
                  ? 'Cover dari file sudah siap (atau tempel URL untuk mengganti)'
                  : 'Atau tempel URL gambar https://...'
              }
              style={{ ...inputStyle, flex: '1 1 260px', backgroundColor: 'var(--color-surface)' }}
            />
          </div>

          {form.coverImage && (
            <div style={{ marginTop: '0.85rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img
                src={form.coverImage}
                alt="Preview cover"
                style={{
                  width: '120px',
                  height: '72px',
                  objectFit: 'cover',
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--color-border)',
                }}
              />
              <button
                type="button"
                onClick={() => setForm({ ...form, coverImage: '', coverStoragePath: '' })}
                style={{ fontSize: '0.76rem', fontWeight: 700, color: '#DC2626' }}
              >
                Hapus Cover
              </button>
            </div>
          )}
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={labelStyle}>Description *</label>
          <textarea
            rows={2}
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
            placeholder="Deskripsi singkat artikel..."
            style={{ ...inputStyle, resize: 'vertical' }}
            required
          />
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.5rem',
              marginBottom: '0.45rem',
            }}
          >
            <label style={{ ...labelStyle, marginBottom: 0 }}>Isi Artikel *</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
              {[
                { label: 'Normal', prefix: '' },
                { label: 'H1', prefix: '# ' },
                { label: 'H2', prefix: '## ' },
                { label: 'H3', prefix: '### ' },
                { label: 'H4', prefix: '#### ' },
                { label: 'H5', prefix: '##### ' },
              ].map((btn) => (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => applyLineFormat(btn.prefix)}
                  style={{
                    padding: '0.25rem 0.55rem',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-bg)',
                    color: 'var(--color-navy)',
                  }}
                >
                  {btn.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => applyLineFormat('- ')}
                title="Ubah baris jadi list"
                style={{
                  padding: '0.25rem 0.55rem',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-bg)',
                  color: 'var(--color-navy)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                <List size={12} /> List
              </button>
              <button
                type="button"
                onClick={insertLinkAtCursor}
                title="Sisipkan link"
                style={{
                  padding: '0.25rem 0.55rem',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  borderRadius: 'var(--radius-xs)',
                  border: '1px solid var(--color-navy)',
                  backgroundColor: 'var(--color-lime-light)',
                  color: 'var(--color-navy)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                }}
              >
                <Link2 size={12} /> Link
              </button>
            </div>
          </div>
          <textarea
            ref={contentRef}
            rows={10}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Tulis isi artikel di sini..."
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.65 }}
            required
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="submit"
            disabled={saving || uploading}
            className="btn btn-primary"
            style={{ padding: '0.72rem 1.5rem', fontSize: '0.82rem' }}
          >
            {editingArticle ? <Check size={16} /> : <Plus size={16} />}
            <span>
              {saving ? 'MENYIMPAN...' : editingArticle ? 'SIMPAN PERUBAHAN' : 'TERBITKAN / SIMPAN ARTIKEL'}
            </span>
          </button>
        </div>
      </form>

      {/* Articles List */}
      <div className="card" style={{ backgroundColor: 'var(--color-surface)', padding: '1.75rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '1.25rem',
          }}
        >
          <h3 style={{ fontSize: '1.05rem', textTransform: 'uppercase' }}>
            Daftar Artikel ({articles.length})
          </h3>
          <button
            type="button"
            onClick={loadArticles}
            className="btn btn-outline"
            style={{ padding: '0.5rem 0.9rem', fontSize: '0.76rem' }}
          >
            <RefreshCw size={14} /> REFRESH
          </button>
        </div>

        {loading ? (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Memuat artikel...</p>
        ) : articles.length === 0 ? (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Belum ada artikel di Firestore. Tulis artikel pertama Anda pada form di atas.
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {articles.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  padding: '1rem',
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 300px' }}>
                  <div
                    style={{
                      width: '72px',
                      height: '52px',
                      borderRadius: 'var(--radius-xs)',
                      backgroundColor: 'var(--color-navy)',
                      overflow: 'hidden',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-lime)',
                    }}
                  >
                    {item.coverImage ? (
                      <img src={item.coverImage} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <ImageIcon size={20} />
                    )}
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontSize: '0.66rem',
                          fontWeight: 800,
                          padding: '0.15rem 0.45rem',
                          borderRadius: '4px',
                          backgroundColor: item.status === 'published' ? 'var(--color-lime)' : '#E5E7EB',
                          border: '1px solid var(--color-navy)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {item.status === 'published' ? 'PUBLISHED' : 'DRAFT'}
                      </span>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                        {item.category} • {formatTimestampId(item.updatedAt) || 'Baru'}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '0.98rem', marginBottom: '0.15rem' }}>{item.title}</h4>
                    <span style={{ fontSize: '0.76rem', color: 'var(--color-text-muted)' }}>
                      /artikel/{item.slug || item.id}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {item.status === 'published' && (
                    <a
                      href={`/artikel/${item.slug || item.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline"
                      style={{ padding: '0.45rem 0.75rem', fontSize: '0.74rem' }}
                    >
                      <ExternalLink size={13} /> LIHAT
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleEdit(item)}
                    className="btn btn-outline"
                    style={{ padding: '0.45rem 0.75rem', fontSize: '0.74rem' }}
                  >
                    <Edit3 size={13} /> EDIT
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    style={{
                      padding: '0.45rem 0.65rem',
                      borderRadius: 'var(--radius-xs)',
                      border: '1.5px solid #DC2626',
                      color: '#DC2626',
                      display: 'inline-flex',
                      alignItems: 'center',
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
