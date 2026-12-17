import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Reveal from './Reveal';
import { applyPageSeo } from '../lib/seo';
import {
  ARTICLE_CATEGORIES,
  fetchPublishedArticles,
  formatTimestampId,
} from '../services/articlesService';

export default function ArticlesPage({ onBackToHome, onConsultClick }) {
  const navigate = useNavigate();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    applyPageSeo({
      title: "Artikel & Wawasan Digital | DPS'C",
      description:
        "Panduan praktis seputar pengembangan website, optimasi SEO, strategi bisnis digital, serta studi kasus proyek dari tim DPS'C.",
      path: '/artikel',
    });
    let active = true;
    fetchPublishedArticles().then((res) => {
      if (!active) return;
      setArticles(res.articles || []);
      setConfigured(res.configured !== false);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const extra = articles.map((a) => a.category).filter(Boolean);
    return ['all', ...Array.from(new Set([...ARTICLE_CATEGORIES, ...extra]))];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((item) => {
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchQuery =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.excerpt?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [articles, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Hero Section matching DPS'C Editorial Style */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
          paddingTop: '2rem',
          paddingBottom: 'clamp(3.25rem, 6vw, 4.75rem)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(12, 20, 26, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(12, 20, 26, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '54%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'min(640px, 88vw)',
            height: '260px',
            background: 'radial-gradient(circle, rgba(217, 218, 22, 0.13) 0%, rgba(217, 218, 22, 0) 70%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: '2rem' }}>
            <button
              onClick={onBackToHome}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.9rem',
                borderRadius: 'var(--radius-xs)',
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                fontSize: '0.78rem',
                fontWeight: 750,
                color: 'var(--color-navy)',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-navy)';
                e.currentTarget.style.backgroundColor = 'var(--color-lime-light)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.backgroundColor = 'var(--color-bg)';
              }}
            >
              <ArrowLeft size={14} />
              <span>Kembali ke Beranda</span>
            </button>
          </div>

          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <Reveal delay={0}>
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 5vw, 3.75rem)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.035em',
                  marginBottom: '1.35rem',
                  textTransform: 'uppercase',
                }}
              >
                <span
                  className="highlight-lime"
                  style={{
                    marginBottom: '0.35rem',
                    padding: '0.06em 0.42em',
                    border: '2px solid var(--color-navy)',
                    boxShadow: '4px 4px 0 var(--color-navy)',
                  }}
                >
                  ARTIKEL
                </span>
                <br />
                WAWASAN &amp; STRATEGI DIGITAL
              </h1>
            </Reveal>

            <Reveal delay={90}>
              <p
                style={{
                  fontSize: 'clamp(0.98rem, 1.35vw, 1.08rem)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.7,
                  maxWidth: '620px',
                  margin: '0 auto',
                }}
              >
                Panduan praktis seputar pengembangan website, optimasi SEO, strategi bisnis digital, serta studi kasus proyek dari tim engineering DPS'C.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Articles Body */}
      <section style={{ paddingTop: '2.75rem', paddingBottom: '5rem', backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          {/* Filter & Search Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '2.25rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '0.45rem 0.9rem',
                      borderRadius: 'var(--radius-xs)',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      letterSpacing: '0.03em',
                      textTransform: 'uppercase',
                      backgroundColor: isActive ? 'var(--color-navy)' : 'var(--color-surface)',
                      color: isActive ? 'var(--color-lime)' : 'var(--color-navy)',
                      border: `1.5px solid ${isActive ? 'var(--color-navy)' : 'var(--color-border)'}`,
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {cat === 'all' ? 'SEMUA ARTIKEL' : cat}
                  </button>
                );
              })}
            </div>

            <div style={{ position: 'relative', minWidth: 0, flex: '1 1 240px', maxWidth: '100%' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)',
                  pointerEvents: 'none',
                }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari judul atau topik artikel..."
                style={{
                  width: '100%',
                  padding: '0.6rem 0.9rem 0.6rem 2.4rem',
                  backgroundColor: 'var(--color-surface)',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: 'var(--radius-xs)',
                  fontSize: '0.85rem',
                  color: 'var(--color-navy)',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          {/* Content States */}
          {loading ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
                gap: '1.5rem',
              }}
            >
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="card"
                  style={{
                    height: '360px',
                    backgroundColor: 'var(--color-surface)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ height: '170px', backgroundColor: 'var(--color-surface-soft)', borderRadius: 'var(--radius-xs)' }} />
                  <div style={{ height: '20px', width: '75%', backgroundColor: 'var(--color-surface-soft)', borderRadius: '4px' }} />
                  <div style={{ height: '48px', width: '100%', backgroundColor: 'var(--color-surface-soft)', borderRadius: '4px' }} />
                </div>
              ))}
            </div>
          ) : filteredArticles.length === 0 ? (
            <div
              className="card"
              style={{
                backgroundColor: 'var(--color-surface)',
                padding: 'clamp(1.75rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2rem)',
                textAlign: 'center',
                maxWidth: '640px',
                margin: '0 auto',
              }}
            >
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-lime-light)',
                  border: '1.5px solid var(--color-navy)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-navy)',
                  marginBottom: '1.25rem',
                }}
              >
                <BookOpen size={24} />
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.65rem', textTransform: 'uppercase' }}>
                {!configured
                  ? 'Database Artikel Belum Terhubung'
                  : articles.length === 0
                  ? 'Belum Ada Artikel Dipublikasikan'
                  : 'Artikel Tidak Ditemukan'}
              </h3>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                {!configured
                  ? 'Konfigurasi Firebase (.env.local / Vercel Environment Variables) diperlukan untuk menampilkan artikel dari Firestore.'
                  : articles.length === 0
                  ? 'Artikel perdana DPS\'C sedang disiapkan. Anda dapat menulis dan mempublikasikan artikel melalui halaman Admin.'
                  : 'Coba ubah kata kunci pencarian atau pilih kategori artikel lainnya.'}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
                {searchQuery || selectedCategory !== 'all' ? (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="btn btn-outline"
                    style={{ padding: '0.65rem 1.25rem', fontSize: '0.82rem' }}
                  >
                    RESET FILTER
                  </button>
                ) : null}
                <button
                  onClick={onConsultClick}
                  className="btn btn-primary"
                  style={{ padding: '0.65rem 1.25rem', fontSize: '0.82rem' }}
                >
                  <span>KONSULTASI PROYEK</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))',
                gap: '1.5rem',
              }}
            >
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  onClick={() => navigate(`/artikel/${article.slug}`)}
                  className="card"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                  }}
                >
                  <div>
                    <div
                      style={{
                        height: '200px',
                        backgroundColor: 'var(--color-navy)',
                        borderBottom: '1px solid var(--color-border)',
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {article.coverImage ? (
                        <img
                          src={article.coverImage}
                          alt={article.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            color: 'var(--color-lime)',
                            padding: '1rem',
                            textAlign: 'center',
                          }}
                        >
                          <BookOpen size={30} />
                          <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                            DPS'C EDITORIAL
                          </span>
                        </div>
                      )}

                      <span
                        style={{
                          position: 'absolute',
                          top: '0.85rem',
                          left: '0.85rem',
                          backgroundColor: 'var(--color-lime)',
                          color: 'var(--color-navy)',
                          border: '1.5px solid var(--color-navy)',
                          borderRadius: 'var(--radius-xs)',
                          padding: '0.2rem 0.55rem',
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                        }}
                      >
                        {article.category || 'Artikel'}
                      </span>
                    </div>

                    <div style={{ padding: '1.5rem 1.5rem 1rem' }}>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '0.85rem',
                          fontSize: '0.75rem',
                          color: 'var(--color-text-secondary)',
                          marginBottom: '0.75rem',
                          fontWeight: 600,
                        }}
                      >
                        {formatTimestampId(article.publishedAt || article.createdAt) && (
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                            <Calendar size={13} />
                            {formatTimestampId(article.publishedAt || article.createdAt)}
                          </span>
                        )}
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Clock size={13} />
                          {article.readTime || '3 menit baca'}
                        </span>
                      </div>

                      <h2
                        style={{
                          fontSize: '1.18rem',
                          lineHeight: 1.32,
                          marginBottom: '0.7rem',
                          color: 'var(--color-navy)',
                        }}
                      >
                        {article.title}
                      </h2>

                      <p
                        style={{
                          fontSize: '0.875rem',
                          color: 'var(--color-text-secondary)',
                          lineHeight: 1.6,
                        }}
                      >
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '1rem 1.5rem 1.35rem',
                      borderTop: '1px solid var(--color-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: 'var(--color-navy)',
                    }}
                  >
                    <span>{article.authorName || "Tim DPS'C"}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      BACA ARTIKEL <ArrowRight size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
