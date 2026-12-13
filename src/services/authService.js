import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { app, db, isFirebaseConfigured } from '../lib/firebase';

function getFirebaseAuth() {
  if (!isFirebaseConfigured || !app) return null;
  return getAuth(app);
}

export async function loginAdmin(email, password) {
  const auth = getFirebaseAuth();
  if (!auth) {
    throw new Error('Firebase belum dikonfigurasi. Isi variabel VITE_FIREBASE_* di .env.local terlebih dahulu.');
  }
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export async function logoutAdmin() {
  const auth = getFirebaseAuth();
  if (!auth) return;
  await signOut(auth);
}

export function subscribeAuthState(callback) {
  const auth = getFirebaseAuth();
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function checkIsAdmin(uid) {
  if (!isFirebaseConfigured || !db || !uid) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch {
    return false;
  }
}
