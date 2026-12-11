import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from './ui';
import { SITE_URL, PORTFOLIO_URL } from '../data/site';

const CATEGORIES = [
  { icon: '🎓', label: 'College life' },
  { icon: '🚌', label: 'Tours & trips' },
  { icon: '💼', label: 'Workplace' },
  { icon: '🎉', label: 'Events' },
  { icon: '😄', label: 'Candid days' },
  { icon: '💍', label: 'Weddings' },
  { icon: '👶', label: 'Baby showers' },
  { icon: '🏢', label: 'Team offsites' },
];

const PACKAGES = [
  {
    name: 'Keepsake',
    tagline: 'A simple, beautiful archive',
    features: ['Up to 50 members', '3 albums + gallery', 'Private member passes', 'Mobile-first design', 'Your colours'],
    featured: false,
  },
  {
    name: 'Signature',
    tagline: 'The full yearbook experience',
    features: [
      'Everything in Keepsake',
      'Unlimited albums & videos',
      'Slideshow & timeline views',
      'Print-ready yearbook export',
      'Custom theme & artwork',
      'Command-palette search',
    ],
    featured: true,
  },
  {
    name: 'Bespoke',
    tagline: 'Built around your story',
    features: ['Everything in Signature', 'Custom features', 'Content & media migration', 'Branding & copywriting', 'Hosting guidance'],
    featured: false,
  },
];

const STEPS = [
  { n: '01', title: 'Share your story', text: 'Tell me who it’s for, the moments that matter and any media you already have.' },
  { n: '02', title: 'We shape it', text: 'Albums, colours, wording and a private pass system — reviewed with you before launch.' },
  { n: '03', title: 'It goes live', text: 'A fast, static site on your own domain. You keep the files and the memories.' },
];

const FAQS = [
  {
    q: 'Is it really private?',
    a: 'Every page is gated behind a member pass verified on the device, and no pass is stored in plaintext. For genuinely sensitive media, I can set up host-level protection (Cloudflare Access or password-protected hosting) as well.',
  },
  {
    q: 'Do I need to pay for a database?',
    a: 'No. The archive is fully static: there is no database or server to maintain. Your media is served like any website, which keeps hosting cheap and fast.',
  },
  {
    q: 'Can I update it later?',
    a: 'Yes. Students, albums and media live in simple data files, so adding a photo or a person is a small, quick change — or I can hand over the project so you can do it yourself.',
  },
  {
    q: 'How long does it take?',
    a: 'A Keepsake build is typically about a week once content is ready. Signature and Bespoke builds depend on how much custom work and media are involved.',
  },
];

export default function FreelanceSection() {
  return (
    <section id="hire" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 60% 70% at 50% 0%, color-mix(in srgb, var(--a1) 12%, transparent), transparent 65%)',
          pointerEvents: 'none',
        }}
      />
      <div className="page-container" style={{ position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="gradient-border"
          style={{
            padding: 'clamp(1.6rem, 5vw, 3.2rem)',
            background: 'var(--glass-bg)',
            borderRadius: 'var(--r-2xl)',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)', gap: '2rem', alignItems: 'start' }} className="hire-grid">
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.7rem' }}>Freelance · by Sam</p>
              <h2 className="font-display" style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '0.9rem' }}>
                Want a living archive like this<br />
                <em className="gradient-text" style={{ fontStyle: 'italic' }}>for your own people?</em>
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-base)', lineHeight: 1.7, maxWidth: '52ch', marginBottom: '1rem' }}>
                This site is a live template built for a college batch — but the same experience can be crafted
                for <strong style={{ color: 'var(--text-primary)' }}>any group or occasion</strong>: college & school
                batches, tours and trips, workplaces and internships, farewells and reunions, weddings, baby showers,
                team offsites and more. Every archive is private, password-protected and built around your story.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.6rem' }}>
                {CATEGORIES.map((c) => (
                  <span key={c.label} className="chip" style={{ cursor: 'default', fontSize: '0.78rem' }}>
                    <span aria-hidden="true">{c.icon}</span> {c.label}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <motion.a
                  href={PORTFOLIO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Start a project <Icon name="arrowRight" size={16} />
                </motion.a>
                <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                  View live site
                </a>
                <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                  View portfolio
                </a>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.7rem' }}>
              {PACKAGES.map((p) => (
                <div
                  key={p.name}
                  className="glass"
                  style={{
                    padding: '1.1rem 1.2rem',
                    borderRadius: 'var(--r-md)',
                    border: p.featured ? '1px solid color-mix(in srgb, var(--a1) 55%, transparent)' : '1px solid var(--glass-border)',
                    background: p.featured ? 'color-mix(in srgb, var(--a1) 7%, var(--glass-bg))' : 'var(--glass-bg)',
                    position: 'relative',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.35rem', flexWrap: 'wrap' }}>
                    <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 600 }}>{p.name}</h3>
                    {p.featured && (
                      <span className="badge badge-gold" style={{ fontSize: '0.56rem', padding: '0.12rem 0.45rem' }}>Most popular</span>
                    )}
                    <span style={{ marginLeft: 'auto', fontSize: '0.72rem', color: 'var(--text-muted)' }}>Quoted per project</span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>{p.tagline}</p>
                  <ul style={{ display: 'grid', gap: '0.25rem' }}>
                    {p.features.map((f) => (
                      <li key={f} style={{ display: 'flex', gap: '0.45rem', alignItems: 'flex-start', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                        <span aria-hidden="true" style={{ color: 'var(--a1)', lineHeight: 1.2 }}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '2.4rem', paddingTop: '1.8rem', borderTop: '1px solid var(--glass-border)' }}>
            <h3 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1.2rem' }}>How it works</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              {STEPS.map((s) => (
                <div key={s.n}>
                  <span className="font-display gradient-text" style={{ fontSize: '2rem', fontWeight: 700, lineHeight: 1 }}>{s.n}</span>
                  <p style={{ fontWeight: 600, fontSize: 'var(--fs-sm)', marginTop: '0.35rem', marginBottom: '0.2rem' }}>{s.title}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h3 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.8rem' }}>Questions</h3>
            <div style={{ display: 'grid', gap: '0.5rem' }}>
              {FAQS.map((f) => (
                <details key={f.q} className="glass" style={{ padding: '0.85rem 1rem', borderRadius: 'var(--r-md)' }}>
                  <summary style={{ cursor: 'pointer', fontSize: 'var(--fs-sm)', fontWeight: 600, listStyle: 'none', display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                    {f.q}
                    <span aria-hidden="true" style={{ color: 'var(--a1)' }}>+</span>
                  </summary>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.65, marginTop: '0.55rem' }}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .hire-grid { grid-template-columns: 1fr !important; }
        }
        details[open] summary span { transform: rotate(45deg); }
        summary::-webkit-details-marker { display: none; }
      `}</style>
    </section>
  );
}
