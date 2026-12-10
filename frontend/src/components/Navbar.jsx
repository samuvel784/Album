import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme, ACCENTS } from '../context/ThemeContext';
import { openCommandPalette } from './CommandPalette';
import { Icon } from './ui';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/students', label: 'Students' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/favorites', label: 'Memory book' },
];

export default function Navbar() {
  const { logout, member } = useAuth();
  const { theme, toggleTheme, accent, setAccent } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accentOpen, setAccentOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    // Close transient menus after navigating to a new page.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
    setAccentOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9000,
          background: scrolled ? 'color-mix(in srgb, var(--bg-base) 78%, transparent)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px) saturate(1.3)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(1.3)' : 'none',
          borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
          transition: 'background 0.3s ease, border-color 0.3s ease, backdrop-filter 0.3s ease',
        }}
      >
        <div
          className="page-container"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68, gap: '1rem' }}
        >
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }} aria-label="Home">
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--a1), var(--a2))',
                display: 'grid',
                placeItems: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1rem',
                color: '#0a0a14',
              }}
            >
              M
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600, letterSpacing: '-0.01em' }}>
              Memories
            </span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }} className="desktop-nav">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                style={({ isActive }) => ({
                  padding: '0.45rem 0.85rem',
                  borderRadius: 'var(--r-full)',
                  fontSize: 'var(--fs-sm)',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: isActive ? 'color-mix(in srgb, var(--a1) 12%, transparent)' : 'transparent',
                  transition: 'all 0.2s ease',
                })}
              >
                {l.label}
              </NavLink>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <button
              onClick={openCommandPalette}
              className="btn btn-ghost btn-sm"
              style={{ gap: '0.5rem', paddingRight: '0.5rem' }}
              aria-label="Open search"
            >
              <Icon name="search" size={16} />
              <span className="hide-sm" style={{ color: 'var(--text-muted)' }}>Search</span>
              <kbd className="hide-sm" style={kbdStyle}>⌘K</kbd>
            </button>

            <Link to="/settings" className="btn btn-ghost btn-icon" aria-label="Settings" title="Settings">
              <Icon name="settings" size={17} />
            </Link>

            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setAccentOpen((o) => !o)}
                className="btn btn-ghost btn-icon"
                aria-label="Change accent colour"
                title="Accent colour"
              >
                <span style={{ width: 16, height: 16, borderRadius: '50%', background: 'linear-gradient(135deg, var(--a1), var(--a2))' }} />
              </button>
              <AnimatePresence>
                {accentOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: 'calc(100% + 10px)',
                      padding: '0.5rem',
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: 'var(--r-md)',
                      boxShadow: 'var(--shadow-lift)',
                      display: 'flex',
                      gap: '0.4rem',
                    }}
                  >
                    {ACCENTS.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => { setAccent(a.id); setAccentOpen(false); }}
                        aria-label={a.label}
                        title={a.label}
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${a.a1}, ${a.a2})`,
                          border: accent === a.id ? '2px solid var(--text-primary)' : '2px solid transparent',
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={toggleTheme} className="btn btn-ghost btn-icon" aria-label="Toggle theme" title="Toggle theme">
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
            </button>

            <button
              onClick={logout}
              className="btn btn-ghost btn-sm hide-sm"
              style={{ color: 'var(--text-secondary)' }}
              title={member?.name ? `Signed in as ${member.name}` : 'Logout'}
            >
              <Icon name="logout" size={15} /> Logout
            </button>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="btn btn-ghost btn-icon hamburger"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: 'hidden', background: 'var(--bg-surface)', borderTop: '1px solid var(--glass-border)' }}
            >
              <div className="page-container" style={{ paddingTop: '0.8rem', paddingBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {member && (
                  <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-muted)', padding: '0.3rem 0 0.6rem' }}>
                    Signed in as <strong style={{ color: 'var(--a1)' }}>{member.name}</strong>
                  </p>
                )}
                {LINKS.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.end}
                    style={({ isActive }) => ({
                      padding: '0.65rem 0.5rem',
                      fontSize: 'var(--fs-base)',
                      color: isActive ? 'var(--a1)' : 'var(--text-secondary)',
                      borderBottom: '1px solid var(--glass-border)',
                    })}
                  >
                    {l.label}
                  </NavLink>
                ))}
                <button onClick={logout} style={{ padding: '0.7rem 0.5rem', textAlign: 'left', color: 'var(--error)', fontSize: 'var(--fs-base)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Icon name="logout" size={16} /> Logout
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <style>{`
        .hamburger { display: none; }
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: inline-flex !important; }
        }
        @media (max-width: 560px) {
          .hide-sm { display: none !important; }
        }
      `}</style>
    </>
  );
}

const kbdStyle = {
  padding: '0.08rem 0.35rem',
  borderRadius: 5,
  border: '1px solid var(--glass-border)',
  fontSize: '0.62rem',
  color: 'var(--text-muted)',
};
