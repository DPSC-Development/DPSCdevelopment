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

export const DEFAULT_PACKAGES = [
  {
    id: 'landing-page',
    category: 'STARTER / EVENT & PROMOSI',
    name: 'Paket Landing Page',
    desc: 'Website satu halaman terfokus & berkonversi tinggi, cocok untuk promosi produk, event, launching, atau UMKM yang ingin langsung menerima pesanan.',
    price: 'Rp 700.000',
    period: '/proyek',
    features: [
      '1 Halaman Web Responsif & Cepat',
      'Hosting Aktif Selama 1 Tahun',
      'Domain (.my.id / .biz.id) Selama 1 Tahun',
      'Custom UI/UX Design (Bukan Template Pasaran)',
      'Integrasi Tombol WhatsApp & Form Kontak',
      'Setup Lengkap & Siap Pakai Hingga Live',
    ],
    highlight: false,
    btnText: 'PILIH PAKET LANDING PAGE',
    order: 1,
    isActive: true,
  },
  {
    id: 'company-profile',
    category: 'PRO / BISNIS & INSTANSI',
    name: 'Paket Company Profile',
    desc: 'Website representatif 5 halaman untuk membangun kredibilitas bisnis, dilengkapi panel admin mandiri, database, dan garansi maintenance 1 tahun.',
    price: 'Rp 2.000.000',
    period: '/proyek',
    features: [
      '5 Halaman Web Lengkap & Interaktif',
      '1 Halaman Admin (Dashboard Kelola Konten)',
      'Domain (.my.id / .biz.id) Selama 1 Tahun',
      'Cloud Hosting Andal Selama 1 Tahun',
      'Maintenance Sistem Penuh Selama 1 Tahun',
      'Database Terintegrasi + File Data Object',
      'Custom Design Eksklusif & SEO-Friendly',
    ],
    highlight: true,
    btnText: 'PILIH PAKET COMPANY PROFILE',
    order: 2,
    isActive: true,
  },
  {
    id: 'custom',
    category: 'SISTEM KHUSUS & WEB APP',
    name: 'Paket Custom',
    desc: 'Sistem web tailor-made sesuai kebutuhan unik bisnis Anda. Sudah mencakup fondasi Paket Company Profile dengan fleksibilitas fitur tanpa batas.',
    price: 'Start Rp 2.000.000',
    period: '- Your Price',
    features: [
      'Minimum Paket Company Profile Lengkap',
      '1 Halaman Admin / Dashboard Kustom',
      'Domain (.my.id / .biz.id) + Hosting 1 Tahun',
      'Maintenance Sistem Penuh 1 Tahun',
      'Custom Feature & Desain Sesuai Alur Bisnis Anda',
      'Rate Frontend Feature: Rp 30.000 / jam',
      'Rate Backend Feature: Rp 50.000 / jam',
    ],
    highlight: false,
    btnText: 'KONSULTASIKAN KEBUTUHAN',
    order: 3,
    isActive: true,
  },
];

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
