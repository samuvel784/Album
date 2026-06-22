import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const ok = await login(password);
    if (!ok) {
      setError('Invalid password');
      setLoading(false);
    }
  };

  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      background: 'var(--bg-base)',
    }}>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 30%, rgba(212,168,83,0.03), transparent 50%)',
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'relative', zIndex: 1,
          width: '100%', maxWidth: 380,
          padding: '2.5rem',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(20px)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--r-xl)',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          style={{
            width: 60, height: 60, margin: '0 auto 1.2rem',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--gold), var(--rose))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem',
          }}
        >
          🔒
        </motion.div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.6rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '0.4rem',
        }}>
          Memories Stay Forever
        </h1>

        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.85rem',
          marginBottom: '1.8rem',
          lineHeight: 1.5,
        }}>
          Enter the class password to view memories
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            autoFocus
            className="input-field"
            style={{ textAlign: 'center', fontSize: '1rem', letterSpacing: '0.15em' }}
          />

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ color: 'var(--error)', fontSize: '0.8rem', margin: 0 }}
            >
              {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="btn btn-primary"
            style={{
              width: '100%',
              justifyContent: 'center',
              padding: '0.8rem',
              fontSize: '0.95rem',
              opacity: loading || !password ? 0.6 : 1,
            }}
          >
            {loading ? 'Verifying...' : 'Enter'}
          </button>
        </form>

        <p style={{
          marginTop: '1.5rem',
          color: 'var(--text-muted)',
          fontSize: '0.7rem',
          lineHeight: 1.5,
        }}>
          Batch 2023–2026 · Computer Applications
        </p>
      </motion.div>
    </main>
  );
}
