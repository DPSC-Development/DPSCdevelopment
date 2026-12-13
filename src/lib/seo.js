const SITE_URL = 'https://www.dpsc.my.id';
const DEFAULT_IMAGE = `${SITE_URL}/dpsc-logo.png`;
const DYNAMIC_JSONLD_ID = 'dpsc-dynamic-jsonld';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function resolveAbsoluteImage(image) {
  const raw = String(image || '').trim();
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith('/')) return `${SITE_URL}${raw}`;
  return DEFAULT_IMAGE;
}

export function applyPageSeo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  robots = 'index, follow',
  jsonLd = null,
}) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;
  const ogImage = resolveAbsoluteImage(image);

  if (title) document.title = title;
  if (description) {
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:description', description);
  }
  if (title) {
    upsertMeta('property', 'og:title', title);
    upsertMeta('name', 'twitter:title', title);
  }

  upsertMeta('name', 'robots', robots);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('name', 'twitter:image', ogImage);
  upsertCanonical(canonicalUrl);

  const existingJsonLd = document.getElementById(DYNAMIC_JSONLD_ID);
  if (jsonLd) {
    const script = existingJsonLd || document.createElement('script');
    script.id = DYNAMIC_JSONLD_ID;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    if (!existingJsonLd) {
      document.head.appendChild(script);
    }
  } else if (existingJsonLd) {
    existingJsonLd.remove();
  }
}

export function toIsoDateString(ts) {
  if (!ts) return undefined;
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString();
}
