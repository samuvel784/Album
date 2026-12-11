import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useTheme, ACCENTS } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { clearAllData } from '../storage/store';
import BackupControls from '../components/BackupControls';
import { Icon } from '../components/ui';
import { usePageMeta } from '../utils/usePageMeta';
import { SITE_URL, PORTFOLIO_URL } from '../data/site';

function formatDate(ms) {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return new Date(ms).toLocaleString();
  }
}

export default function Settings() {
  usePageMeta({ title: 'Settings', description: 'Appearance, local data and account settings.' });

  const navigate = useNavigate();
  const { member, expiresAt, logout } = useAuth();
  const { theme, accent, setAccent, toggleTheme } = useTheme();
  const { favorites } = useFavorites();
  const [resetting, setResetting] = useState(false);

  const onLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const onReset = async () => {
    const ok = window.confirm(
      'Erase this device’s saved students, preferences and session? This cannot be undone.'
    );
    if (!ok) return;
    try {
      setResetting(true);
      await clearAllData();
      toast.success('Local data cleared');
      setTimeout(() => {
        window.location.href = '/login';
      }, 600);
    } catch {
      toast.error('Could not clear local data');
      setResetting(false);
    }
  };

  return (
    <main style={{ paddingTop: 100, paddingBottom: '6rem', minHeight: '100vh' }}>
      <div className="page-container" style={{ maxWidth: 880 }}>
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '1.2rem' }}>
          <Link to="/" className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" size={15} /> Home
          </Link>
        </motion.div>

        <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>Preferences</p>
        <h1 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '0.4rem' }}>
          Settings
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.2rem', maxWidth: '55ch' }}>
          Everything here is stored on this device only. Nothing is sent to a server.
        </p>

        {/* Account */}
        <section className="card" style={{ padding: 'clamp(1.2rem, 3vw, 1.8rem)', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div
              aria-hidden="true"
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--a1), var(--a2))',
                display: 'grid',
                placeItems: 'center',
                color: '#0a0a14',
                fontFamily: 'var(--font-display)',
                fontSize: '1.4rem',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {(member?.name || 'M').trim().charAt(0).toUpperCase()}
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <p style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>
                Signed in as
              </p>
              <p className="font-display" style={{ fontSize: '1.35rem', fontWeight: 600, lineHeight: 1.2 }}>
                {member?.name || 'Member'}
              </p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {member?.role || 'Member'} · Session expires {formatDate(expiresAt)}
              </p>
            </div>
            <button onClick={onLogout} className="btn btn-ghost btn-sm">
              <Icon name="logout" size={15} /> Log out
            </button>
          </div>
        </section>

        {/* Appearance */}
        <section className="card" style={{ padding: 'clamp(1.2rem, 3vw, 1.8rem)', marginBottom: '1rem' }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>
            Appearance
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.2rem' }}>
            <div>
              <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 600 }}>Theme</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Currently using the {theme} theme.</p>
            </div>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button className="chip" data-active={theme === 'dark'} onClick={() => theme !== 'dark' && toggleTheme()} aria-pressed={theme === 'dark'}>
                <Icon name="moon" size={14} /> Dark
              </button>
              <button className="chip" data-active={theme === 'light'} onClick={() => theme !== 'light' && toggleTheme()} aria-pressed={theme === 'light'}>
                <Icon name="sun" size={14} /> Light
              </button>
            </div>
          </div>

          <p style={{ fontSize: 'var(--fs-sm)', fontWeight: 600, marginBottom: '0.15rem' }}>Accent colour</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.7rem' }}>Choose the mood for gradients and highlights.</p>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            {ACCENTS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAccent(a.id)}
                aria-label={a.label}
                aria-pressed={accent === a.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.45rem 0.8rem 0.45rem 0.45rem',
                  borderRadius: 'var(--r-full)',
                  border: accent === a.id ? '1px solid var(--a1)' : '1px solid var(--glass-border)',
                  background: accent === a.id ? 'color-mix(in srgb, var(--a1) 12%, transparent)' : 'transparent',
                  fontSize: '0.8rem',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${a.a1}, ${a.a2})`,
                    border: '1px solid rgba(255,255,255,0.18)',
                  }}
                />
                {a.label}
              </button>
            ))}
          </div>
        </section>

        {/* Data */}
        <section style={{ marginBottom: '1rem' }}>
          <BackupControls />
          <div className="card" style={{ padding: '1.2rem 1.4rem', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 220 }}>
              <p style={{ fontWeight: 600, fontSize: 'var(--fs-sm)' }}>Local data</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.5 }}>
                {favorites.length} saved {favorites.length === 1 ? 'student' : 'students'}, plus your theme and session.
              </p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={onReset} disabled={resetting} style={{ color: 'var(--error)' }}>
              <Icon name="close" size={14} /> {resetting ? 'Clearing…' : 'Clear local data'}
            </button>
          </div>
        </section>

        {/* About / security */}
        <section className="card" style={{ padding: 'clamp(1.2rem, 3vw, 1.8rem)' }}>
          <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.6rem' }}>
            About this archive
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)', lineHeight: 1.7, marginBottom: '0.8rem' }}>
            A private digital yearbook for the 2023–2026 Computer Applications batch. Each member receives
            their own pass, which is verified on this device with PBKDF2 (150,000 iterations) — the plaintext
            pass is never stored or sent anywhere. The guest pass on the login screen is intentionally public
            so anyone can preview the template.
          </p>
          <div className="glass" style={{ padding: '0.9rem 1rem', borderRadius: 'var(--r-md)', marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
              <strong style={{ color: 'var(--text-secondary)' }}>Honest security note:</strong> a purely
              front-end app cannot make media truly private. The pass hashes ship to the browser and someone
              with the file URL can still open it. Treat the pass as a privacy screen for casual access, and
              use host-level protection (Vercel Password Protection, Cloudflare Access, etc.) if you need
              real access control.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-soft btn-sm">
              Visit live site <Icon name="arrowRight" size={14} />
            </a>
            <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              Template by Sam <Icon name="arrowRight" size={14} />
            </a>
            <Link to="/print" className="btn btn-ghost btn-sm">
              <Icon name="download" size={14} /> Print yearbook
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
