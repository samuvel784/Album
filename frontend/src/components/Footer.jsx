import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './ui';
import { SITE_URL, PORTFOLIO_URL } from '../data/site';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: 'relative', borderTop: '1px solid var(--glass-border)', marginTop: '2rem', overflow: 'hidden' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -160,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 700,
          height: 320,
          borderRadius: '50% 50% 0 0',
          background: 'radial-gradient(ellipse, color-mix(in srgb, var(--a1) 10%, transparent), transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div className="page-container" style={{ position: 'relative', paddingTop: '3.5rem', paddingBottom: '2rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '2rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.9rem' }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--a1), var(--a2))',
                  display: 'grid',
                  placeItems: 'center',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  color: '#0a0a14',
                }}
              >
                M
              </div>
              <span className="font-display" style={{ fontSize: '1.05rem', fontWeight: 600 }}>Memories</span>
            </div>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '30ch' }}>
              A private digital yearbook for the 2023–2026 Computer Applications batch. Every face, every story — preserved.
            </p>
          </div>

          <div>
            <h4 className="eyebrow" style={{ color: 'var(--a1)', marginBottom: '0.8rem' }}>Explore</h4>
            {[
              { to: '/', label: 'Home' },
              { to: '/students', label: 'All students' },
              { to: '/gallery', label: 'Gallery' },
              { to: '/favorites', label: 'My memory book' },
              { to: '/print', label: 'Print yearbook' },
              { to: '/settings', label: 'Settings' },
            ].map((l) => (
              <Link key={l.to} to={l.to} style={{ display: 'block', fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: '0.5rem', transition: 'color 0.2s' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--a1)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div>
            <h4 className="eyebrow" style={{ color: 'var(--a2)', marginBottom: '0.8rem' }}>The batch</h4>
            {[
              { label: 'Year', value: '2023 – 2026' },
              { label: 'Members', value: '38' },
              { label: 'Department', value: 'Computer Applications' },
            ].map((r) => (
              <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>{r.label}</span>
                <span style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', fontWeight: 500 }}>{r.value}</span>
              </div>
            ))}
          </div>

          <div>
            <h4 className="eyebrow" style={{ color: 'var(--sky)', marginBottom: '0.8rem' }}>Build one</h4>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '0.8rem' }}>
              Like this template? Sam builds custom, private archives for any group or occasion.
            </p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-soft btn-sm">
                Live site <Icon name="arrowRight" size={14} />
              </a>
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                Contact Sam <Icon name="arrowRight" size={14} />
              </a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem', textAlign: 'center' }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', fontWeight: 300, letterSpacing: '0.18em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
            2023 – 2026
          </h2>
          <p className="font-accent" style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            “Made with memories”
          </p>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', letterSpacing: '0.04em', marginTop: '0.3rem' }}>
            © {year} Batch 2023–2026 · Built with love · Template by Sam
          </p>
        </div>
      </div>
    </footer>
  );
}
