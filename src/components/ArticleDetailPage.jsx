import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { BRAND_INFO, TEAM_MEMBERS } from '../data/contentData';
import { applyPageSeo, toIsoDateString } from '../lib/seo';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';
import {
  fetchPublishedArticleBySlug,
  fetchPublishedArticles,
  formatTimestampId,
} from '../services/articlesService';

const LINK_TOKEN_REGEX =
  /(\[[^\]]+\]\((?:https?:\/\/|www\.|[a-zA-Z0-9-]+\.[a-zA-Z]{2,})[^)\s]*\)|https?:\/\/[^\s<>"']+|(?:www\.)?[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+(?:\/[^\s<>"']*|\.(?:com|id|net|org|io|app|dev|co|xyz|info|edu|gov)\b))/g;

function normalizeHref(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function parseArticleBlocks(rawText) {
  const lines = String(rawText || '').replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let paragraphLines = [];
  let listItems = [];

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paragraphLines.join('\n') });
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({ type: 'list', items: listItems });
      listItems = [];
    }
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,5})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        text: headingMatch[2].trim(),
      });
      continue;
    }

    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\)$/);
    if (imageMatch) {
      flushParagraph();
      flushList();
      blocks.push({
        type: 'image',
        alt: imageMatch[1],
        src: imageMatch[2],
      });
      continue;
    }

    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      flushParagraph();
      listItems.push(trimmed.slice(2).trim());
      continue;
    }

    flushList();
    paragraphLines.push(rawLine);
  }

  flushParagraph();
  flushList();
  return blocks;
}

function extractHeadings(rawText) {
  const blocks = parseArticleBlocks(rawText);
  const headings = [];
  blocks.forEach((block, index) => {
    if (block.type === 'heading') {
      headings.push({
        id: `section-${index}`,
        text: block.text,
        level: block.level,
      });
    }
  });
  return headings;
}

const linkStyle = {
  color: 'var(--color-navy)',
  fontWeight: 700,
  textDecoration: 'underline',
  textDecorationColor: 'var(--color-lime)',
  textDecorationThickness: '2px',
  textUnderlineOffset: '3px',
  wordBreak: 'break-word',
};

function renderInlineText(text) {
  const str = String(text || '');
  const nodes = [];
  let lastIndex = 0;
  let keyCounter = 0;

  for (const match of str.matchAll(LINK_TOKEN_REGEX)) {
    const token = match[0];
    const start = match.index ?? 0;

    // Hindari menangkap bagian domain dari alamat email (mis. nama@gmail.com)
    if (start > 0 && str[start - 1] === '@') {
      continue;
    }

    if (start > lastIndex) {
      nodes.push(str.slice(lastIndex, start));
    }

    const mdMatch = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (mdMatch) {
      nodes.push(
        <a
          key={`lnk-${keyCounter++}`}
          href={normalizeHref(mdMatch[2])}
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
        >
          {mdMatch[1]}
        </a>
      );
      lastIndex = start + token.length;
      continue;
    }

    const trailingMatch = token.match(/([.,;:!?)]+)$/);
    const trailing = trailingMatch ? trailingMatch[1] : '';
    const cleanUrl = trailing ? token.slice(0, -trailing.length) : token;

    const looksLikeValidHost =
      /^https?:\/\//i.test(cleanUrl) ||
      /^www\./i.test(cleanUrl) ||
      cleanUrl.includes('/') ||
      /\.(com|id|net|org|io|app|dev|co|xyz|info|edu|gov)$/i.test(cleanUrl);

    if (!looksLikeValidHost) {
      nodes.push(token);
      lastIndex = start + token.length;
      continue;
    }

    nodes.push(
      <a
        key={`lnk-${keyCounter++}`}
        href={normalizeHref(cleanUrl)}
        target="_blank"
        rel="noopener noreferrer"
        style={linkStyle}
      >
        {cleanUrl}
      </a>
    );
    if (trailing) {
      nodes.push(trailing);
    }
    lastIndex = start + token.length;
  }

  if (lastIndex < str.length) {
    nodes.push(str.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : str;
}

const HEADING_STYLES = {
  1: { fontSize: '1.85rem', marginTop: '2.5rem', marginBottom: '0.9rem' },
  2: { fontSize: '1.52rem', marginTop: '2.25rem', marginBottom: '0.8rem' },
  3: { fontSize: '1.28rem', marginTop: '1.85rem', marginBottom: '0.7rem' },
  4: { fontSize: '1.12rem', marginTop: '1.55rem', marginBottom: '0.6rem' },
  5: { fontSize: '0.98rem', marginTop: '1.35rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.03em' },
};

function renderStructuredContent(rawText) {
  const blocks = parseArticleBlocks(rawText);

  return blocks.map((block, index) => {
    if (block.type === 'heading') {
      const HeadingTag = `h${Math.min(5, Math.max(1, block.level))}`;
      const style = HEADING_STYLES[block.level] || HEADING_STYLES[2];
      return (
        <HeadingTag
          key={index}
          id={`section-${index}`}
          style={{
            ...style,
            color: 'var(--color-navy)',
            scrollMarginTop: '5.5rem',
          }}
        >
          {renderInlineText(block.text)}
        </HeadingTag>
      );
    }

    if (block.type === 'image') {
      return (
        <figure key={index} style={{ margin: '1.75rem 0' }}>
          <img
            src={block.src}
            alt={block.alt || 'Ilustrasi artikel'}
            style={{
              width: '100%',
              borderRadius: 'var(--radius-md)',
              border: '1.5px solid var(--color-navy)',
              boxShadow: 'var(--shadow-sm)',
              display: 'block',
            }}
          />
          {block.alt && (
            <figcaption
              style={{
                fontSize: '0.78rem',
                color: 'var(--color-text-secondary)',
                marginTop: '0.5rem',
                textAlign: 'center',
              }}
            >
              {block.alt}
            </figcaption>
          )}
        </figure>
      );
    }

    if (block.type === 'list') {
      return (
        <ul
          key={index}
          style={{
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
            margin: '1.2rem 0',
            padding: '1.15rem 1.3rem',
            backgroundColor: 'var(--color-bg)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-sm)',
          }}
        >
          {block.items.map((item, itemIdx) => (
            <li
              key={itemIdx}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.65rem',
                fontSize: '0.98rem',
                lineHeight: 1.68,
                color: 'var(--color-text-primary)',
              }}
            >
              <span
                style={{
                  marginTop: '0.48rem',
                  width: '8px',
                  height: '8px',
                  borderRadius: '2px',
                  backgroundColor: 'var(--color-lime)',
                  border: '1.5px solid var(--color-navy)',
                  flexShrink: 0,
                }}
              />
              <span>{renderInlineText(item)}</span>
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={index}
        style={{
          fontSize: '1.02rem',
          lineHeight: 1.82,
          color: 'var(--color-text-primary)',
          marginBottom: '1.25rem',
          whiteSpace: 'pre-line',
        }}
      >
        {renderInlineText(block.text)}
      </p>
    );
  });
}

export default function ArticleDetailPage({ onConsultClick }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [related, setRelated] = useState([]);
  const [loadedSlug, setLoadedSlug] = useState(null);
  const [copied, setCopied] = useState(false);

  const loading = loadedSlug !== slug;

  useEffect(() => {
    window.scrollTo({ top: 0 });
    let active = true;

    Promise.all([fetchPublishedArticleBySlug(slug), fetchPublishedArticles()]).then(
      ([found, allRes]) => {
        if (!active) return;
        setArticle(found);
        if (found) {
          const publishedIso = toIsoDateString(found.publishedAt || found.createdAt);
          const modifiedIso = toIsoDateString(found.updatedAt) || publishedIso;
          applyPageSeo({
            title: `${found.title} | Artikel DPS'C`,
            description: found.excerpt,
            path: `/artikel/${found.slug || slug}`,
            image: found.coverImage,
            type: 'article',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: found.title,
              description: found.excerpt,
              articleSection: found.category || 'Artikel',
              datePublished: publishedIso,
              dateModified: modifiedIso,
              author: {
                '@type': 'Person',
                name: found.authorName || "Tim DPS'C",
              },
              publisher: {
                '@type': 'Organization',
                name: "DPS'C (Development Per Second Creator)",
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.dpsc.my.id/dpsc-logo-square.png',
                },
              },
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': `https://www.dpsc.my.id/artikel/${found.slug || slug}`,
              },
            },
          });
        } else {
          applyPageSeo({
            title: "Artikel Tidak Ditemukan | DPS'C",
            description: 'Artikel yang Anda cari belum tersedia.',
            path: `/artikel/${slug || ''}`,
            robots: 'noindex, nofollow',
          });
        }
        const others = (allRes.articles || []).filter((item) => item.slug !== slug).slice(0, 3);
        setRelated(others);
        setLoadedSlug(slug);
      }
    );

    return () => {
      active = false;
    };
  }, [slug]);

  const headings = useMemo(() => extractHeadings(article?.content), [article?.content]);

  const matchedAuthor = useMemo(() => {
    const rawName = String(article?.authorName || '').trim().toLowerCase();
    return TEAM_MEMBERS.find(
      (member) => rawName && (rawName === member.name.toLowerCase() || rawName.includes(member.name.toLowerCase()))
    );
  }, [article?.authorName]);

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const handleWhatsAppShare = () => {
    const shareText = `${article?.title || "Artikel DPS'C"} - ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
  };

  const handleLinkedInShare = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  if (loading) {
    return (
      <section style={{ padding: '4rem 0 6rem', backgroundColor: 'var(--color-surface)' }}>
        <div className="container">
          <div className="article-hero-grid">
            <div>
              <div style={{ height: '24px', width: '130px', backgroundColor: 'var(--color-bg)', marginBottom: '1rem', borderRadius: '4px' }} />
              <div style={{ height: '48px', width: '90%', backgroundColor: 'var(--color-bg)', marginBottom: '1rem', borderRadius: '4px' }} />
              <div style={{ height: '72px', width: '80%', backgroundColor: 'var(--color-bg)', borderRadius: '4px' }} />
            </div>
            <div style={{ height: '290px', width: '100%', backgroundColor: 'var(--color-bg)', borderRadius: 'var(--radius-md)' }} />
          </div>
        </div>
      </section>
    );
  }

  if (!article) {
    return (
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--color-bg)' }}>
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <div className="card" style={{ padding: '3rem 2rem', backgroundColor: 'var(--color-surface)' }}>
            <h1 style={{ fontSize: '1.6rem', marginBottom: '0.75rem' }}>ARTIKEL TIDAK DITEMUKAN</h1>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
              Artikel yang Anda cari mungkin belum dipublikasikan atau URL sudah berubah.
            </p>
            <button
              onClick={() => navigate('/artikel')}
              className="btn btn-primary"
              style={{ padding: '0.7rem 1.35rem', fontSize: '0.85rem' }}
            >
              <ArrowLeft size={15} />
              <span>KEMBALI KE DAFTAR ARTIKEL</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  const publishedLabel = formatTimestampId(article.publishedAt || article.createdAt);
  const authorDisplayName = article.authorName || "Tim DPS'C";
  const authorBio =
    matchedAuthor?.bio ||
    'Tim pengembang web DPS\'C yang fokus pada arsitektur website cepat, SEO-friendly, dan sistem digital modern.';
  const authorAvatar = matchedAuthor?.image || '/dpsc-logo-square.png';

  return (
    <article style={{ backgroundColor: 'var(--color-surface)' }}>
      {/* Split Hero Header matching Editorial Reference */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--color-bg)',
          borderBottom: '1px solid var(--color-border)',
          paddingTop: '1.85rem',
          paddingBottom: 'clamp(2.5rem, 5vw, 3.75rem)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(12, 20, 26, 0.035) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(12, 20, 26, 0.035) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            pointerEvents: 'none',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: '1.75rem' }}>
            <button
              onClick={() => navigate('/artikel')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.42rem 0.85rem',
                borderRadius: 'var(--radius-xs)',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                fontSize: '0.76rem',
                fontWeight: 800,
                color: 'var(--color-navy)',
              }}
            >
              <ArrowLeft size={14} />
              <span>Semua Artikel</span>
            </button>
          </div>

          <div className="article-hero-grid">
            {/* Left: Category, Title, Excerpt, Author + Date */}
            <div>
              <div style={{ marginBottom: '0.85rem' }}>
                <span
                  style={{
                    display: 'inline-block',
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-navy)',
                    border: '1.5px solid var(--color-navy)',
                    borderRadius: 'var(--radius-xs)',
                    padding: '0.2rem 0.6rem',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  {article.category || 'Artikel'}
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(1.55rem, 4.5vw, 2.75rem)',
                  lineHeight: 1.15,
                  color: 'var(--color-navy)',
                  marginBottom: '1rem',
                }}
              >
                {article.title}
              </h1>

              <p
                style={{
                  fontSize: '1.02rem',
                  lineHeight: 1.65,
                  color: 'var(--color-text-secondary)',
                  marginBottom: '1.75rem',
                  maxWidth: '540px',
                }}
              >
                {article.excerpt}
              </p>

              {/* Author meta matching reference */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    border: '1.5px solid var(--color-navy)',
                    backgroundColor: 'var(--color-lime)',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={authorAvatar}
                    alt={authorDisplayName}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: matchedAuthor?.imagePosition || 'center',
                    }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--color-navy)' }}>
                    {authorDisplayName}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                    {publishedLabel ? `${publishedLabel} • ` : ''}
                    {article.readTime || '3 menit baca'}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Cover Image Frame */}
            <div>
              <div
                style={{
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '2px solid var(--color-navy)',
                  boxShadow: '6px 6px 0 var(--color-navy)',
                  backgroundColor: 'var(--color-navy)',
                  aspectRatio: '16 / 10',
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
                      gap: '0.65rem',
                      color: 'var(--color-lime)',
                      padding: '1.5rem',
                      textAlign: 'center',
                    }}
                  >
                    <BookOpen size={36} />
                    <span style={{ fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      DPS'C DIGITAL INSIGHTS
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Editorial Body: Left TOC + Center Content + Right Share & Author */}
      <section style={{ paddingTop: 'clamp(2.5rem, 5vw, 3.75rem)', paddingBottom: '4.5rem' }}>
        <div className="container">
          <div className="article-body-grid">
            {/* LEFT SIDEBAR: Table of Contents & Quick Consult CTA */}
            <aside className="article-sidebar-sticky">
              <div style={{ marginBottom: '1.5rem' }}>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--color-navy)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Dalam Artikel Ini
                </div>

                {headings.length > 0 ? (
                  <nav
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.85rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem',
                    }}
                  >
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        style={{
                          fontSize: '0.8rem',
                          lineHeight: 1.45,
                          fontWeight: h.level <= 2 ? 700 : 500,
                          paddingLeft: `${Math.max(0, h.level - 2) * 0.6}rem`,
                          color: 'var(--color-text-secondary)',
                          borderLeft: h.level <= 2 ? '2px solid var(--color-lime)' : 'none',
                          paddingInlineStart: h.level <= 2 ? '0.55rem' : `${0.55 + Math.max(0, h.level - 2) * 0.55}rem`,
                        }}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                ) : (
                  <div
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '0.85rem',
                      fontSize: '0.8rem',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {article.title}
                  </div>
                )}
              </div>

              {/* Left Consultation Box matching reference Newsletter slot */}
              <div
                style={{
                  backgroundColor: 'var(--color-bg)',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.1rem',
                }}
              >
                <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '0.35rem' }}>
                  Butuh Website Bisnis?
                </div>
                <p style={{ fontSize: '0.76rem', lineHeight: 1.55, color: 'var(--color-text-secondary)', marginBottom: '0.85rem' }}>
                  Konsultasi gratis kebutuhan Landing Page, Company Profile, atau Web App bersama tim DPS'C.
                </p>
                <button
                  onClick={onConsultClick}
                  className="btn btn-primary"
                  style={{ width: '100%', padding: '0.58rem 0.85rem', fontSize: '0.74rem' }}
                >
                  <span>KONSULTASI GRATIS</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </aside>

            {/* CENTER COLUMN: Clean Editorial Article Content */}
            <div style={{ minWidth: 0 }}>
              {renderStructuredContent(article.content)}

              {/* Bottom CTA Banner */}
              <div
                style={{
                  marginTop: '2.5rem',
                  backgroundColor: 'var(--color-navy)',
                  color: 'var(--color-surface)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div style={{ maxWidth: '420px' }}>
                  <h3 style={{ color: 'var(--color-lime)', fontSize: '1.12rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>
                    DISKUSIKAN PROYEK WEBSITE ANDA
                  </h3>
                  <p style={{ color: '#D3DAE0', fontSize: '0.86rem', lineHeight: 1.55 }}>
                    Dapatkan estimasi biaya transparan dan timeline pengerjaan langsung dari tim developer kami.
                  </p>
                </div>
                <button
                  onClick={onConsultClick}
                  className="btn btn-primary"
                  style={{ padding: '0.72rem 1.25rem', fontSize: '0.78rem' }}
                >
                  <span>MULAI DISKUSI</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* RIGHT SIDEBAR: Share + Written By Card */}
            <aside className="article-sidebar-sticky">
              {/* Share Section */}
              <div style={{ marginBottom: '1.75rem' }}>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--color-navy)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Bagikan Artikel
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={handleCopyShare}
                    title="Salin Link Artikel"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-xs)',
                      border: '1.5px solid var(--color-navy)',
                      backgroundColor: copied ? 'var(--color-lime)' : 'var(--color-bg)',
                      color: 'var(--color-navy)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppShare}
                    title="Bagikan ke WhatsApp"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-xs)',
                      border: '1.5px solid var(--color-border)',
                      backgroundColor: 'var(--color-bg)',
                      color: 'var(--color-navy)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <MessageCircle size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={handleLinkedInShare}
                    title="Bagikan ke LinkedIn"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: 'var(--radius-xs)',
                      border: '1.5px solid var(--color-border)',
                      backgroundColor: 'var(--color-bg)',
                      color: 'var(--color-navy)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <LinkedinIcon size={15} />
                  </button>

                  {copied && (
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                      Link disalin!
                    </span>
                  )}
                </div>
              </div>

              {/* Written By Card */}
              <div
                style={{
                  backgroundColor: 'var(--color-bg)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1.15rem',
                }}
              >
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '0.85rem',
                  }}
                >
                  Ditulis Oleh
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.75rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '1.5px solid var(--color-navy)',
                      backgroundColor: 'var(--color-lime)',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={authorAvatar}
                      alt={authorDisplayName}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: matchedAuthor?.imagePosition || 'center',
                      }}
                    />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--color-navy)' }}>
                      {authorDisplayName}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                      {matchedAuthor?.role || publishedLabel || "Tim Editorial DPS'C"}
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.78rem', lineHeight: 1.6, color: 'var(--color-text-secondary)', marginBottom: '0.9rem' }}>
                  {authorBio}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <a
                    href={matchedAuthor?.socials?.instagram || BRAND_INFO.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-surface)',
                      color: 'var(--color-navy)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    title="Instagram"
                  >
                    <InstagramIcon size={14} />
                  </a>
                  <a
                    href={matchedAuthor?.socials?.linkedin || BRAND_INFO.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-surface)',
                      color: 'var(--color-navy)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    title="LinkedIn"
                  >
                    <LinkedinIcon size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyShare}
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid var(--color-border)',
                      backgroundColor: 'var(--color-surface)',
                      color: 'var(--color-navy)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    title="Salin Link"
                  >
                    <Share2 size={14} />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Articles Band */}
      {related.length > 0 && (
        <section
          style={{
            backgroundColor: 'var(--color-bg)',
            borderTop: '1px solid var(--color-border)',
            padding: '3.5rem 0 4.5rem',
          }}
        >
          <div className="container">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.35rem', textTransform: 'uppercase' }}>
              ARTIKEL LAINNYA
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '1.35rem',
              }}
            >
              {related.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/artikel/${item.slug}`)}
                  className="card"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    padding: '1.35rem',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {item.category}
                  </span>
                  <h4 style={{ fontSize: '1.02rem', margin: '0.45rem 0 0.55rem', lineHeight: 1.35 }}>
                    {item.title}
                  </h4>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: 'var(--color-navy)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    Baca Selengkapnya <ArrowRight size={13} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
