const SITE_URL = 'https://www.dpsc.my.id';
const DEFAULT_PROJECT_ID = 'dpsc-team';

function escapeXml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toYyyyMmDd(rawTimestamp) {
  if (!rawTimestamp) return new Date().toISOString().slice(0, 10);
  const parsed = new Date(rawTimestamp);
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString().slice(0, 10);
  return parsed.toISOString().slice(0, 10);
}

async function fetchPublishedArticleUrls() {
  const projectId = process.env.VITE_FIREBASE_PROJECT_ID || DEFAULT_PROJECT_ID;
  const apiKey = process.env.VITE_FIREBASE_API_KEY;
  const endpoint = new URL(
    `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`
  );
  if (apiKey) {
    endpoint.searchParams.set('key', apiKey);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2000);

  let response;
  try {
    response = await fetch(endpoint.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'articles' }],
          select: {
            fields: [
              { fieldPath: 'slug' },
              { fieldPath: 'updatedAt' },
              { fieldPath: 'publishedAt' },
            ],
          },
          where: {
            fieldFilter: {
              field: { fieldPath: 'status' },
              op: 'EQUAL',
              value: { stringValue: 'published' },
            },
          },
        },
      }),
    });
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    throw new Error(`Firestore runQuery HTTP ${response.status}`);
  }

  const rows = await response.json();
  if (!Array.isArray(rows)) return [];

  const urls = [];
  for (const row of rows) {
    const doc = row?.document;
    if (!doc?.name) continue;
    const fields = doc.fields || {};
    const docId = doc.name.split('/').pop();
    const slug = fields.slug?.stringValue || docId;
    if (!slug) continue;

    const updatedIso =
      fields.updatedAt?.timestampValue ||
      fields.publishedAt?.timestampValue ||
      doc.updateTime;

    urls.push({
      loc: `${SITE_URL}/artikel/${encodeURIComponent(slug)}`,
      lastmod: toYyyyMmDd(updatedIso),
      changefreq: 'monthly',
      priority: '0.8',
    });
  }
  return urls;
}

export default async function handler(req, res) {
  let articleUrls = [];
  try {
    articleUrls = await fetchPublishedArticleUrls();
  } catch (err) {
    console.warn('Sitemap fallback (gagal memuat artikel Firestore):', err?.message || err);
  }

  const latestArticleDate = articleUrls.reduce(
    (latest, item) => (item.lastmod > latest ? item.lastmod : latest),
    '2026-12-17'
  );

  const staticUrls = [
    { loc: `${SITE_URL}/`, lastmod: '2026-12-17', changefreq: 'weekly', priority: '1.0' },
    { loc: `${SITE_URL}/portofolio`, lastmod: '2026-12-17', changefreq: 'monthly', priority: '0.8' },
    { loc: `${SITE_URL}/artikel`, lastmod: latestArticleDate, changefreq: 'weekly', priority: '0.9' },
  ];

  const allUrls = [...staticUrls, ...articleUrls];
  const xmlItems = allUrls
    .map(
      (item) => `  <url>
    <loc>${escapeXml(item.loc)}</loc>
    <lastmod>${escapeXml(item.lastmod)}</lastmod>
    <changefreq>${escapeXml(item.changefreq)}</changefreq>
    <priority>${escapeXml(item.priority)}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlItems}
</urlset>
`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  res.setHeader('CDN-Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  res.status(200).send(xml);
}
