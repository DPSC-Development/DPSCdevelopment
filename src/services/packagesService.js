import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { DEFAULT_PACKAGES } from '../data/defaultPackages';

export { DEFAULT_PACKAGES };

const COLLECTION_NAME = 'packages';

function sortPackages(items) {
  return [...items].sort((a, b) => (Number(a.order) || 999) - (Number(b.order) || 999));
}

export function slugifyPackageId(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60) || `paket-${Date.now()}`;
}

export async function fetchPublicPackages() {
  if (!isFirebaseConfigured || !db) {
    return { packages: DEFAULT_PACKAGES, source: 'fallback' };
  }

  try {
    const q = query(collection(db, COLLECTION_NAME), where('isActive', '==', true));
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
      return { packages: DEFAULT_PACKAGES, source: 'fallback' };
    }
    const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
    return { packages: sortPackages(items), source: 'firestore' };
  } catch (err) {
    console.warn('Gagal mengambil paket dari Firestore, memakai data bawaan:', err);
    return { packages: DEFAULT_PACKAGES, source: 'fallback' };
  }
}

export async function fetchAllPackagesAdmin() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  const snapshot = await getDocs(collection(db, COLLECTION_NAME));
  const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  return sortPackages(items);
}

export async function createPackage(pkgData) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  const id = pkgData.id ? slugifyPackageId(pkgData.id) : slugifyPackageId(pkgData.name);
  const payload = {
    category: String(pkgData.category || '').trim(),
    name: String(pkgData.name || '').trim(),
    desc: String(pkgData.desc || '').trim(),
    price: String(pkgData.price || '').trim(),
    period: String(pkgData.period || '').trim(),
    features: (pkgData.features || []).map((f) => String(f).trim()).filter(Boolean),
    highlight: Boolean(pkgData.highlight),
    btnText: String(pkgData.btnText || 'PILIH PAKET').trim(),
    order: Number(pkgData.order) || 1,
    isActive: pkgData.isActive !== false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(db, COLLECTION_NAME, id), payload);
  return id;
}

export async function updatePackage(id, pkgData) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  const payload = {
    category: String(pkgData.category || '').trim(),
    name: String(pkgData.name || '').trim(),
    desc: String(pkgData.desc || '').trim(),
    price: String(pkgData.price || '').trim(),
    period: String(pkgData.period || '').trim(),
    features: (pkgData.features || []).map((f) => String(f).trim()).filter(Boolean),
    highlight: Boolean(pkgData.highlight),
    btnText: String(pkgData.btnText || 'PILIH PAKET').trim(),
    order: Number(pkgData.order) || 1,
    isActive: Boolean(pkgData.isActive),
    updatedAt: serverTimestamp(),
  };

  await updateDoc(doc(db, COLLECTION_NAME, id), payload);
}

export async function deletePackage(id) {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  await deleteDoc(doc(db, COLLECTION_NAME, id));
}

export async function seedDefaultPackages() {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase belum dikonfigurasi.');
  }
  for (const pkg of DEFAULT_PACKAGES) {
    await createPackage(pkg);
  }
}
