import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

export default function Footer() {
  const [year] = useState(new Date().getFullYear());
  const [musicOn, setMusicOn] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showClass, setShowClass] = useState(false);
  const navigate = useNavigate();

  const handleHashClick = (hash) => {
    navigate('/');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }, 100);
  };

  return (
    <footer style={{
      position: 'relative',
      padding: '4rem 0 2rem',
      overflow: 'hidden',
      borderTop: '1px solid var(--glass-border)',
      marginTop: '2rem',
    }}>
      {/* Background gradient */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: '50%',
        transform: 'translateX(-50%)',
        width: 600, height: 300,
        borderRadius: '50% 50% 0 0',
        background: 'radial-gradient(ellipse, rgba(212,168,83,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Main footer content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, var(--gold), var(--rose))',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontSize: '0.88rem', fontWeight: 700, color: 'var(--bg-base)',
              }}>M</div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 500 }}>
                Memories
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '28ch' }}>
              A digital yearbook for the 2023–2026 batch. Every face, every name, every story — preserved.
            </p>
          </div>

          {/* Batch info */}
          <div>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
              Batch
            </h4>
            {[
              { label: 'Year', value: '2023 – 2026' },
              { label: 'Students', value: '38' },
              { label: 'Department', value: 'Computer Applications' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', maxWidth: '220px' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{label}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Links */}
          <div>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--rose)', marginBottom: '1rem' }}>
              Navigate
            </h4>
            {[
              { to: '/', label: 'Home' },
              { to: '/images', label: 'Images' },
              { to: '/videos', label: 'Videos' },
            ].map(({ to, label }) => (
              <Link
                key={label}
                to={to}
                style={{
                  display: 'block',
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  marginBottom: '0.5rem',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
              >
                {label}
              </Link>
            ))}
            <button
              onClick={() => handleHashClick('students')}
              style={{
                display: 'block',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: '0.5rem',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                fontFamily: 'inherit',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
            >
              All Students
            </button>
            <button
              onClick={() => handleHashClick('friendship')}
              style={{
                display: 'block',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: '0.5rem',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                fontFamily: 'inherit',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
            >
              Our Story
            </button>
          </div>

          {/* Music toggle */}
          <div>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--sky)', marginBottom: '1rem' }}>
              Ambience
            </h4>
            <motion.button
              onClick={() => setMusicOn(m => !m)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.7rem',
                padding: '0.7rem 1.2rem',
                background: musicOn ? 'rgba(126,179,232,0.12)' : 'var(--glass-bg)',
                border: `1px solid ${musicOn ? 'rgba(126,179,232,0.3)' : 'var(--glass-border)'}`,
                borderRadius: 'var(--r-md)',
                cursor: 'pointer',
                color: musicOn ? 'var(--sky)' : 'var(--text-secondary)',
                fontSize: '0.82rem',
              }}
            >
              {/* Sound wave icon */}
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                {musicOn ? (
                  <>
                    <path d="M2 6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M5 4v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M8 2v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M11 5v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    <path d="M14 7v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </>
                ) : (
                  <>
                    <path d="M2 7v4M5 5v8M8 3v12M11 6v6M14 8v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                  </>
                )}
              </svg>
              {musicOn ? 'Nostalgia Mode On' : 'Toggle Ambience'}
            </motion.button>
            <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.5rem', lineHeight: 1.5 }}>
              A gentle reminder: some memories are best felt in silence.
            </p>
          </div>

          {/* About */}
          <div>
            <h4 style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
              About
            </h4>
            <button
              onClick={() => setShowAbout(true)}
              style={{
                display: 'block',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: '0.5rem',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'color 0.2s ease',
                fontFamily: 'inherit',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
            >
              What We Collect
            </button>
            <a
              href="https://portfolio-beta-sam.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
                marginBottom: '0.5rem',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
            >
              Contact
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '2rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.7rem',
          textAlign: 'center',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 300,
            letterSpacing: '0.15em',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
          }}>
            2023 – 2026
          </h2>
          <p style={{
            fontFamily: 'var(--font-accent)',
            fontStyle: 'italic',
            color: 'var(--text-muted)',
            fontSize: '0.95rem',
          }}>
            "Made with memories"
          </p>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.06em', marginTop: '0.5rem' }}>
            © {year} Batch 2023-2026. Built with love for the batch that made every day worth showing up for.
          </p>
        </div>
      </div>

      {/* About Modal */}
      {showAbout && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowAbout(false)}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={e => e.stopPropagation()}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--r-lg)',
              padding: '2rem',
              maxWidth: '500px',
              maxHeight: '80vh',
              overflow: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--gold)' }}>What We Collect</h3>
              <button
                onClick={() => setShowAbout(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  padding: 0,
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--rose)', marginBottom: '0.5rem' }}>From Students</h4>
                <ul style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '1rem' }}>
                  <li>Profile photos and candid moments</li>
                  <li>Names and personal details</li>
                  <li>Messages and wishes for batch mates</li>
                  <li>Favorite memories and experiences</li>
                  <li>Words of wisdom and advice</li>
                </ul>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--sky)', marginBottom: '0.5rem' }}>What We Create</h4>
                <ul style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '1rem' }}>
                  <li>Digital yearbook archive</li>
                  <li>Interactive student profiles</li>
                  <li>Photo and video gallery</li>
                  <li>Class story timeline</li>
                  <li>Memory wall with wishes</li>
                </ul>
              </div>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '0.5rem' }}>Why This Exists</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                  To preserve the precious moments of our journey together — the friendships, 
                  laughter, and lessons that shaped us. In a world that keeps moving forward, 
                  we wanted a place where our batch could look back and remember.
                </p>
              </div>

              <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'rgba(212,168,83,0.08)', border: '1px solid rgba(212,168,83,0.2)', borderRadius: 'var(--r-md)' }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--gold)', marginBottom: '0.5rem' }}>Get This Website For Your Batch</h4>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                  Create a beautiful digital yearbook for your class or batch.
                </p>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '0.5rem' }}>
                  <strong style={{ color: 'var(--rose)' }}>Pricing:</strong>
                </p>
                <ul style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '1rem', marginBottom: '0.5rem' }}>
                  <li>Same template: <strong style={{ color: 'var(--gold)' }}>₹1000</strong></li>
                  <li>With modifications: <strong style={{ color: 'var(--gold)' }}>₹1200 - ₹2000</strong></li>
                  <li>Per Students: <strong style={{ color: 'var(--gold)' }}>₹30</strong></li>
                </ul>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                  Available for 10th, 12th, and college students.
                </p>
                <a
                  href="https://portfolio-beta-sam.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.6rem 1rem',
                    background: 'var(--gold)',
                    color: 'var(--bg-base)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    borderRadius: 'var(--r-md)',
                    transition: 'opacity 0.2s ease',
                  }}
                  onMouseEnter={e => e.target.style.opacity = '0.85'}
                  onMouseLeave={e => e.target.style.opacity = '1'}
                >
                  Contact Me
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Class of 2026 Modal */}
      {showClass && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowClass(false)}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
          }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={e => e.stopPropagation()}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--r-lg)',
              padding: '2.5rem',
              textAlign: 'center',
            }}
          >
            <button
              onClick={() => setShowClass(false)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                fontSize: '1.5rem',
                cursor: 'pointer',
                padding: 0,
                lineHeight: 1,
              }}
            >
              ×
            </button>
            <h3 style={{ fontSize: '2rem', fontWeight: 300, color: 'var(--text-muted)', letterSpacing: '0.15em', marginBottom: '1rem' }}>
              Class of 2026
            </h3>
            <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: 300, color: 'var(--gold)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
              The Unforgettable
            </h2>
            <p style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--rose)' }}>38</p>
          </motion.div>
        </motion.div>
      )}
    </footer>
  );
}
