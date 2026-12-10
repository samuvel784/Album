import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { demoHint } from '../data/access';
import { Icon } from '../components/ui';
import { usePageMeta } from '../utils/usePageMeta';

export default function Login() {
  usePageMeta({
    title: 'Members only',
    description: 'Enter your member pass to open the private yearbook.',
  });
  const { isAuthenticated, login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [cooldown, setCooldown] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const timer = window.setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cooldown > 0) return;
    setError('');
    setLoading(true);
    const ok = await login(password);
    if (!ok) {
      const next = attempts + 1;
      setAttempts(next);
      if (next >= 5) {
        setAttempts(0);
        setCooldown(30);
        setError('Too many attempts. Please wait 30 seconds and try again.');
      } else {
        setError('That pass did not match. Please try again.');
      }
      setLoading(false);
    }
  };

  const copyDemo = async () => {
    if (!demoHint) return;
    let ok = false;
    try {
      await navigator.clipboard.writeText(demoHint);
      ok = true;
    } catch {
      // Fallback for browsers/contexts where the async clipboard API is blocked.
      const ta = document.createElement('textarea');
      ta.value = demoHint;
      ta.setAttribute('readonly', '');
      ta.setAttribute('aria-hidden', 'true');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const useDemo = () => {
    if (!demoHint) return;
    setPassword(demoHint);
    setError('');
  };

  return (
    <main
      style={{
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 60% 50% at 50% 25%, color-mix(in srgb, var(--a1) 20%, transparent), transparent 65%), radial-gradient(ellipse 50% 40% at 80% 90%, color-mix(in srgb, var(--a2) 16%, transparent), transparent 65%)',
        }}
      />
      <button
        onClick={toggleTheme}
        className="btn btn-ghost btn-icon"
        aria-label="Toggle theme"
        style={{ position: 'absolute', top: '1.2rem', right: '1.2rem', zIndex: 2 }}
      >
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
      </button>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="gradient-border"
        style={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: 420,
          padding: 'clamp(1.8rem, 5vw, 2.8rem)',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderRadius: 'var(--r-2xl)',
          textAlign: 'center',
          boxShadow: 'var(--shadow-lift)',
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.1 }}
          style={{
            width: 64,
            height: 64,
            margin: '0 auto 1.2rem',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--a1), var(--a2))',
            display: 'grid',
            placeItems: 'center',
            fontSize: '1.7rem',
            color: '#0a0a14',
            boxShadow: '0 12px 40px color-mix(in srgb, var(--a1) 35%, transparent)',
          }}
        >
          🔒
        </motion.div>

        <h1 className="font-display" style={{ fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 600, marginBottom: '0.4rem' }}>
          Memories Stay Forever
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-sm)', marginBottom: '1.7rem', lineHeight: 1.5 }}>
          Members-only. Enter your pass to step back into the archive.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your pass"
            autoFocus
            autoComplete="current-password"
            className="input-field"
            aria-label="Member passphrase"
            style={{ textAlign: 'center', fontSize: '1rem', letterSpacing: '0.18em' }}
          />

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert"
              style={{ color: 'var(--error)', fontSize: 'var(--fs-xs)', margin: 0 }}
            >
              {error}
            </motion.p>
          )}

          <button type="submit" disabled={loading || !password || cooldown > 0} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            {cooldown > 0 ? `Wait ${cooldown}s` : loading ? 'Verifying…' : 'Enter the archive'}
          </button>
        </form>

        {demoHint && (
          <div
            className="glass"
            style={{
              marginTop: '1.4rem',
              padding: '0.85rem 0.9rem',
              borderRadius: 'var(--r-md)',
              textAlign: 'left',
              position: 'relative',
            }}
          >
            <p
              style={{
                fontSize: '0.66rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--a1)',
                fontWeight: 600,
                marginBottom: '0.45rem',
              }}
            >
              ✨ Example guest pass
            </p>

            <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'stretch', flexWrap: 'wrap' }}>
              <code
                style={{
                  flex: '1 1 150px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.55rem 0.6rem',
                  borderRadius: 'var(--r-sm)',
                  background: 'color-mix(in srgb, var(--a1) 10%, transparent)',
                  border: '1px solid color-mix(in srgb, var(--a1) 32%, transparent)',
                  fontSize: '0.84rem',
                  letterSpacing: '0.02em',
                  overflowWrap: 'anywhere',
                }}
              >
                {demoHint}
              </code>
              <button
                type="button"
                onClick={copyDemo}
                className="btn btn-ghost btn-sm"
                aria-label={copied ? 'Pass copied' : 'Copy example pass'}
              >
                <Icon name={copied ? 'check' : 'copy'} size={14} /> {copied ? 'Copied' : 'Copy'}
              </button>
              <button type="button" onClick={useDemo} className="btn btn-soft btn-sm">
                Use this pass
              </button>
            </div>

            <p style={{ marginTop: '0.5rem', fontSize: '0.68rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Every member gets their own private pass. This guest pass is public so you can explore the
              template.
            </p>
            <span
              aria-live="polite"
              style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}
            >
              {copied ? 'Pass copied to clipboard' : ''}
            </span>
          </div>
        )}

        <details className="login-howto">
          <summary>How member passes work</summary>
          <ol>
            <li>
              <strong>One private pass per member</strong>, plus an optional shared batch pass. The organiser
              sends each pass privately — it is never posted publicly.
            </li>
            <li>
              <strong>Hashed, never stored.</strong> Passes are checked with PBKDF2-SHA256 (150,000 iterations)
              and a random salt. Your plaintext pass never leaves this device.
            </li>
            <li>
              <strong>Verified on your device.</strong> There are no accounts, no server and no tracking.
            </li>
            <li>
              <strong>7-day local session.</strong> You stay signed in on this device until it expires; log out
              any time from <strong>Settings</strong>.
            </li>
            <li>
              <strong>Guessing is slowed.</strong> After 5 wrong attempts, entry pauses for 30 seconds.
            </li>
            <li>
              <strong>An honest limit.</strong> This is a static site, so the pass hashes ship to the browser
              and direct media links are public. Treat the pass as a privacy screen, not real access control —
              use host-level protection for genuinely private media.
            </li>
            <li>
              <strong>Getting or rotating a pass.</strong> The organiser generates a new one with the included
              script and shares it directly with that member.
            </li>
          </ol>
        </details>

        <p style={{ marginTop: '0.7rem', color: 'var(--text-muted)', fontSize: '0.68rem', letterSpacing: '0.04em' }}>
          Batch 2023–2026 · Computer Applications
        </p>
      </motion.div>

      <style>{`
        .login-howto { margin-top: 1rem; text-align: left; border-top: 1px solid var(--glass-border); padding-top: 0.9rem; }
        .login-howto summary {
          cursor: pointer;
          list-style: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--text-secondary);
          padding: 0.15rem 0;
        }
        .login-howto summary::-webkit-details-marker { display: none; }
        .login-howto summary::after {
          content: '+';
          color: var(--a1);
          font-size: 1rem;
          line-height: 1;
          transition: transform 0.2s ease;
        }
        .login-howto[open] summary::after { transform: rotate(45deg); }
        .login-howto summary:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; border-radius: 4px; }
        .login-howto ol {
          margin: 0.6rem 0 0;
          padding-left: 1.1rem;
          display: grid;
          gap: 0.5rem;
          font-size: 0.71rem;
          line-height: 1.55;
          color: var(--text-muted);
        }
        .login-howto ol li strong { color: var(--text-secondary); font-weight: 600; }
        @media (prefers-reduced-motion: reduce) {
          .login-howto summary::after { transition: none; }
        }
      `}</style>
    </main>
  );
}
