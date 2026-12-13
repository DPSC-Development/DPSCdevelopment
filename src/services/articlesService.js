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
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, isFirebaseConfigured, storage } from '../lib/firebase';

const COLLECTION_NAME = 'articles';
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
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

export async function uploadArticleCover(file, slugHint) {
  if (!isFirebaseConfigured || !storage) {
    throw new Error('Firebase Storage belum dikonfigurasi. Periksa VITE_FIREBASE_STORAGE_BUCKET di .env.local.');
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error('Format gambar harus JPG, PNG, WebP, atau GIF.');
  }
  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    throw new Error('Ukuran gambar maksimal 5 MB.');
  }

  const safeSlug = slugifyArticleTitle(slugHint) || 'cover';
  const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
  const storagePath = `articles/${safeSlug}-${Date.now()}.${ext}`;
  const storageRef = ref(storage, storagePath);

  await uploadBytes(storageRef, file, { contentType: file.type });
  const url = await getDownloadURL(storageRef);
  return { url, path: storagePath };
}

export async function deleteArticleCover(storagePath) {
  if (!storage || !storagePath || !storagePath.startsWith('articles/')) return;
  try {
    await deleteObject(ref(storage, storagePath));
  } catch (err) {
    console.warn('Gagal menghapus file cover lama di Storage:', err);
  }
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
