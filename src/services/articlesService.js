import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';

const COLLECTION_NAME = 'articles';
const MAX_INPUT_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_COVER_DATA_URL_LENGTH = 220000;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export const ARTICLE_CATEGORIES = [
  'Tips Website',
  'SEO & Bisnis',
  'Studi Kasus',
  'Teknologi',
  'Panduan Digital',
  'Game',
];

export function slugifyArticleTitle(title) {
  return String(title || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

export function estimateReadTime(content) {
  const words = String(content || '').trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} menit baca`;
}

export function formatTimestampId(ts) {
  if (!ts) return '';
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function getTimestampMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  const parsed = new Date(ts).getTime();
  return Number.isNaN(parsed) ? 0 : parsed;
}

export async function fetchPublishedArticles() {
  if (!isFirebaseConfigured || !db) {
    return { articles: [], configured: false };
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), where('status', '==', 'published'));
    const snapshot = await getDocs(q);
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    items.sort(
      (a, b) =>
        (getTimestampMillis(b.publishedAt) || getTimestampMillis(b.createdAt)) -
        (getTimestampMillis(a.publishedAt) || getTimestampMillis(a.createdAt))
    );
    return { articles: items, configured: true };
  } catch (err) {
    console.error('Gagal memuat artikel terbit:', err);
    return { articles: [], configured: true, error: err.message };
  }
}

export async function fetchPublishedArticleBySlug(slug) {
  if (!isFirebaseConfigured || !db || !slug) {
    return null;
  }
  const snap = await getDoc(doc(db, COLLECTION_NAME, slug));
  if (!snap.exists()) return null;
  const data = snap.data();
  if (data.status !== 'published') return null;
  return { id: snap.id, ...data };
}

export async function fetchAllArticlesAdmin() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  const snapshot = await getDocs(collection(db, COLLECTION_NAME));
  const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  items.sort((a, b) => getTimestampMillis(b.updatedAt) - getTimestampMillis(a.updatedAt));
  return items;
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('File gambar tidak dapat dibaca.'));
    };
    img.src = objectUrl;
  });
}

function encodeCanvas(img, width, height, mimeType, quality) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(width));
  canvas.height = Math.max(1, Math.round(height));
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Browser tidak mendukung pemrosesan gambar.');
  }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL(mimeType, quality);
}

export async function uploadArticleCover(file) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Format gambar harus JPG, PNG, WebP, atau GIF.');
  }
  if (file.size > MAX_INPUT_IMAGE_BYTES) {
    throw new Error('Ukuran file gambar maksimal 10 MB.');
  }

  const img = await loadImageFromFile(file);
  const maxWidth = 1200;
  const maxHeight = 800;
  const baseScale = Math.min(1, maxWidth / img.width, maxHeight / img.height);
  let targetWidth = img.width * baseScale;
  let targetHeight = img.height * baseScale;

  const mimeCandidates = ['image/webp', 'image/jpeg'];
  const qualitySteps = [0.82, 0.7, 0.58, 0.45];

  for (let round = 0; round < 3; round += 1) {
    for (const mime of mimeCandidates) {
      for (const quality of qualitySteps) {
        const dataUrl = encodeCanvas(img, targetWidth, targetHeight, mime, quality);
        const matchesMime = dataUrl.startsWith(`data:${mime};base64,`);
        if (matchesMime && dataUrl.length <= MAX_COVER_DATA_URL_LENGTH) {
          return { url: dataUrl, path: '' };
        }
      }
    }
    targetWidth *= 0.75;
    targetHeight *= 0.75;
  }

  throw new Error('Gambar terlalu besar setelah dikompres. Gunakan gambar lain atau tempel URL gambar.');
}

export async function deleteArticleCover() {
  // Cover disimpan langsung sebagai URL / data URI terkompresi tanpa bucket eksternal.
}

export async function createArticle(articleData) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  const slug = slugifyArticleTitle(articleData.slug || articleData.title);
  if (slug.length < 3) {
    throw new Error('Slug artikel minimal 3 karakter huruf/angka.');
  }

  const docRef = doc(db, COLLECTION_NAME, slug);
  const existing = await getDoc(docRef);
  if (existing.exists()) {
    throw new Error(`Artikel dengan slug "${slug}" sudah ada. Gunakan judul atau slug lain.`);
  }

  const isPublished = articleData.status === 'published';
  const content = String(articleData.content || '').trim();

  await setDoc(docRef, {
    title: String(articleData.title || '').trim(),
    slug,
    excerpt: String(articleData.excerpt || '').trim(),
    content,
    category: String(articleData.category || ARTICLE_CATEGORIES[0]).trim(),
    coverImage: String(articleData.coverImage || '').trim(),
    coverStoragePath: String(articleData.coverStoragePath || '').trim(),
    authorName: String(articleData.authorName || "Tim DPS'C").trim(),
    readTime: String(articleData.readTime || estimateReadTime(content)).trim(),
    status: isPublished ? 'published' : 'draft',
    publishedAt: isPublished ? serverTimestamp() : null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  return slug;
}

export async function updateArticle(slug, articleData, previousArticle) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  const isPublished = articleData.status === 'published';
  const content = String(articleData.content || '').trim();

  const nextPublishedAt = isPublished
    ? (previousArticle?.publishedAt || serverTimestamp())
    : null;

  await updateDoc(doc(db, COLLECTION_NAME, slug), {
    title: String(articleData.title || '').trim(),
    excerpt: String(articleData.excerpt || '').trim(),
    content,
    category: String(articleData.category || ARTICLE_CATEGORIES[0]).trim(),
    coverImage: String(articleData.coverImage || '').trim(),
    coverStoragePath: String(articleData.coverStoragePath || '').trim(),
    authorName: String(articleData.authorName || "Tim DPS'C").trim(),
    readTime: String(articleData.readTime || estimateReadTime(content)).trim(),
    status: isPublished ? 'published' : 'draft',
    publishedAt: nextPublishedAt,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteArticle(slug, coverStoragePath) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  await deleteDoc(doc(db, COLLECTION_NAME, slug));
  if (coverStoragePath) {
    await deleteArticleCover(coverStoragePath);
  }
}
