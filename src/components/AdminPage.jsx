import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Lock, LogOut, Package, RefreshCw, ShieldAlert } from 'lucide-react';
import { isFirebaseConfigured } from '../lib/firebase';
import {
  checkIsAdmin,
  loginAdmin,
  logoutAdmin,
  subscribeAuthState,
} from '../services/authService';
import AdminPackagesTab from './admin/AdminPackagesTab';
import AdminArticlesTab from './admin/AdminArticlesTab';

export default function AdminPage({ onBackToSite }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('packages');

  const verifyAdminRole = async (currentUser) => {
    if (!currentUser) {
      setIsAdmin(false);
      return;
    }
    setCheckingRole(true);
    const allowed = await checkIsAdmin(currentUser.uid);
    setIsAdmin(allowed);
    setCheckingRole(false);
  };

  useEffect(() => {
    document.title = "Admin Panel | DPS'C";
    const unsubscribe = subscribeAuthState(async (currentUser) => {
      setUser(currentUser);
      await verifyAdminRole(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      await loginAdmin(email, password);
    } catch (err) {
      setLoginError(err.message || 'Email atau password tidak sesuai.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
    setEmail('');
    setPassword('');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column' }}>
      {/* Top Admin Bar */}
      <header
        style={{
          backgroundColor: 'var(--color-lime)',
          borderBottom: '2px solid var(--color-navy)',
          position: 'sticky',
          top: 0,
          zIndex: 40,
        }}
      >
        <div
          className="container"
          style={{
            height: '3.8rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button
              onClick={onBackToSite}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.38rem 0.75rem',
                borderRadius: 'var(--radius-xs)',
                border: '1.5px solid var(--color-navy)',
                backgroundColor: 'var(--color-surface)',
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--color-navy)',
              }}
            >
              <ArrowLeft size={14} />
              <span>WEB UTAMA</span>
            </button>
            <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1rem', color: 'var(--color-navy)' }}>
              DPS'C ADMIN PANEL
            </span>
          </div>

          {user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.4rem 0.8rem',
                  borderRadius: 'var(--radius-xs)',
                  backgroundColor: 'var(--color-navy)',
                  color: 'var(--color-lime)',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                }}
              >
                <LogOut size={13} />
                <span>KELUAR</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Workspace */}
      <main className="container" style={{ paddingTop: '2.5rem', paddingBottom: '4rem', flexGrow: 1 }}>
        {!isFirebaseConfigured ? (
          <div className="card" style={{ maxWidth: '640px', margin: '2rem auto', padding: '2rem', backgroundColor: 'var(--color-surface)' }}>
            <h1 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
              Firebase Belum Dikonfigurasi
            </h1>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: '1rem' }}>
              Salin file <code>.env.example</code> menjadi <code>.env.local</code> dan isi konfigurasi project Firebase Anda (serta tambahkan di Vercel Environment Variables saat deploy):
            </p>
            <pre
              style={{
                backgroundColor: 'var(--color-navy)',
                color: 'var(--color-lime)',
                padding: '1rem',
                borderRadius: 'var(--radius-xs)',
                fontSize: '0.78rem',
                overflowX: 'auto',
                lineHeight: 1.6,
              }}
            >
{`VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...`}
            </pre>
          </div>
        ) : authLoading || checkingRole ? (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
            Memeriksa sesi admin...
          </div>
        ) : !user ? (
          <div className="card" style={{ maxWidth: '440px', margin: '2.5rem auto', padding: '2.25rem', backgroundColor: 'var(--color-surface)' }}>
            <div
              style={{
                width: '44px',
                height: '44px',
                borderRadius: 'var(--radius-xs)',
                backgroundColor: 'var(--color-lime)',
                border: '1.5px solid var(--color-navy)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem',
              }}
            >
              <Lock size={20} color="var(--color-navy)" />
            </div>
            <h1 style={{ fontSize: '1.4rem', marginBottom: '0.35rem', textTransform: 'uppercase' }}>
              LOGIN ADMIN DPS'C
            </h1>
            <p style={{ fontSize: '0.86rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
              Masuk dengan akun Email &amp; Password Firebase Authentication yang terdaftar sebagai admin.
            </p>

            {loginError && (
              <div
                style={{
                  padding: '0.75rem',
                  borderRadius: 'var(--radius-xs)',
                  backgroundColor: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  marginBottom: '1rem',
                }}
              >
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, marginBottom: '0.35rem' }}>
                  EMAIL ADMIN
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dpsc.webdev@gmail.com"
                  required
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1.5px solid var(--color-border)',
                    backgroundColor: 'var(--color-bg)',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, marginBottom: '0.35rem' }}>
                  PASSWORD
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-xs)',
                    border: '1.5px solid var(--color-border)',
                    backgroundColor: 'var(--color-bg)',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.78rem', fontSize: '0.84rem', marginTop: '0.25rem' }}
              >
                {loginLoading ? 'MEMPROSES...' : 'MASUK KE DASHBOARD'}
              </button>
            </form>
          </div>
        ) : !isAdmin ? (
          <div className="card" style={{ maxWidth: '640px', margin: '2rem auto', padding: '2rem', backgroundColor: 'var(--color-surface)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem', color: '#B45309' }}>
              <ShieldAlert size={22} />
              <h2 style={{ fontSize: '1.2rem', textTransform: 'uppercase' }}>
                Akun Belum Terdaftar Sebagai Admin
              </h2>
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: '1rem' }}>
              Anda login sebagai <strong>{user.email}</strong>, namun dokumen hak akses admin belum ada di koleksi Firestore <code>admins</code>. Tambahkan dokumen berikut di Firebase Console → Firestore Database:
            </p>
            <pre
              style={{
                backgroundColor: 'var(--color-navy)',
                color: 'var(--color-lime)',
                padding: '1rem',
                borderRadius: 'var(--radius-xs)',
                fontSize: '0.78rem',
                overflowX: 'auto',
                lineHeight: 1.6,
                marginBottom: '1.25rem',
              }}
            >
{`Collection: admins
Document ID: ${user.uid}
Fields:
  email: "${user.email || ''}"
  name: "Admin DPS'C"
  role: "admin"`}
            </pre>
            <button
              onClick={() => verifyAdminRole(user)}
              className="btn btn-primary"
              style={{ padding: '0.65rem 1.25rem', fontSize: '0.8rem' }}
            >
              <RefreshCw size={14} /> CEK ULANG AKSES ADMIN
            </button>
          </div>
        ) : (
          <div>
            {/* Dashboard Tabs */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1.75rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <button
                  onClick={() => setActiveTab('packages')}
                  className={`btn ${activeTab === 'packages' ? 'btn-dark' : 'btn-outline'}`}
                  style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}
                >
                  <Package size={15} />
                  <span>KELOLA PAKET</span>
                </button>
                <button
                  onClick={() => setActiveTab('articles')}
                  className={`btn ${activeTab === 'articles' ? 'btn-dark' : 'btn-outline'}`}
                  style={{ padding: '0.65rem 1.2rem', fontSize: '0.8rem' }}
                >
                  <BookOpen size={15} />
                  <span>KELOLA ARTIKEL</span>
                </button>
              </div>
            </div>

            {activeTab === 'packages' ? <AdminPackagesTab /> : <AdminArticlesTab />}
          </div>
        )}
      </main>
    </div>
  );
}
