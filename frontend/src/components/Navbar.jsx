import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 9999,
        background: scrolled ? 'rgba(7,7,20,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70, paddingTop: scrolled ? '0.5rem' : '1.5rem' }}>
        {/* Left - Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Memories
          </span>
        </Link>

        {/* Right - Navigation Links */}
        <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Link to="/images" className="nav-link" style={navLinkStyle(location.pathname === '/images')}>
            Images
          </Link>
          <Link to="/videos" className="nav-link" style={navLinkStyle(location.pathname === '/videos')}>
            Videos
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(o => !o)}
          style={{ display: 'none' }}
          className="hamburger-btn"
          aria-label="Toggle menu"
        >
          <div style={{ width: 22, height: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                height: 2, background: 'var(--text-primary)', borderRadius: 2,
                display: 'block', width: i === 1 ? '70%' : '100%',
                transition: 'all 0.3s ease',
              }}/>
            ))}
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              overflow: 'hidden',
              background: 'rgba(7,7,20,0.96)',
              borderTop: '1px solid var(--glass-border)',
              paddingBottom: '1rem',
            }}
          >
            <div className="page-container" style={{ paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <Link to="/" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Home</Link>
              <Link to="/images" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Images</Link>
              <Link to="/videos" onClick={() => setMenuOpen(false)} style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Videos</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}

function navLinkStyle(active) {
  return {
    color: active ? 'var(--gold)' : 'var(--text-secondary)',
    fontSize: '0.88rem',
    fontWeight: active ? 500 : 400,
    transition: 'color 0.2s ease',
    letterSpacing: '0.01em',
  };
}