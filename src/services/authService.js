import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';

export async function loginAdmin(email, password) {
  if (!isFirebaseConfigured || !auth) {
    throw new Error('Firebase belum dikonfigurasi. Isi variabel VITE_FIREBASE_* di .env.local terlebih dahulu.');
  }
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export async function logoutAdmin() {
  if (!auth) return;
  await signOut(auth);
}

export function subscribeAuthState(callback) {
  if (!isFirebaseConfigured || !auth) {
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
