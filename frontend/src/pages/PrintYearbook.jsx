import React from 'react';
import { Link } from 'react-router-dom';
import { students } from '../data/students';
import { getPublicAvatar } from '../utils/avatar';
import { Icon } from '../components/ui';
import { usePageMeta } from '../utils/usePageMeta';

export default function PrintYearbook() {
  usePageMeta({
    title: 'Print yearbook',
    description: 'A print-ready keepsake of the 2023–2026 batch.',
  });

  return (
    <main className="print-page" style={{ paddingTop: 100, paddingBottom: '5rem', minHeight: '100vh' }}>
      <div className="page-container" style={{ maxWidth: 1040 }}>
        <div className="no-print" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.4rem' }}>
          <Link to="/students" className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" size={15} /> Students
          </Link>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => window.print()}>
            <Icon name="download" size={15} /> Print / Save as PDF
          </button>
        </div>

        <header className="print-cover" style={{ textAlign: 'center', marginBottom: '2.5rem', paddingBottom: '1.6rem', borderBottom: '1px solid var(--glass-border)' }}>
          <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>Computer Applications · 2023 – 2026</p>
          <h1 className="font-display" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            Memories That Stay Forever
          </h1>
          <p className="font-accent" style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginTop: '0.6rem' }}>
            The class of 2026, in their own words.
          </p>
        </header>

        <div className="print-grid">
          {students.map((s) => (
            <article key={s.id} className="print-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.7rem' }}>
                <img
                  src={getPublicAvatar(s.id)}
                  alt=""
                  width={64}
                  height={64}
                  style={{ width: 64, height: 64, borderRadius: '50%', flexShrink: 0, border: '1px solid var(--glass-border)' }}
                />
                <div style={{ minWidth: 0 }}>
                  <h2 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 600, lineHeight: 1.15 }}>{s.name}</h2>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.04em' }}>
                    {s.rollNumber} · {s.dept}
                  </p>
                </div>
              </div>

              {s.tagline && (
                <p className="font-accent" style={{ fontStyle: 'italic', fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  “{s.tagline}”
                </p>
              )}

              {s.bio && <p style={{ fontSize: '0.78rem', lineHeight: 1.6, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{s.bio}</p>}

              {s.quote && (
                <p style={{ fontSize: '0.76rem', lineHeight: 1.55, marginBottom: '0.4rem' }}>
                  <strong style={{ color: 'var(--a1)' }}>Quote: </strong>{s.quote}
                </p>
              )}

              {s.bestMoment && (
                <p style={{ fontSize: '0.76rem', lineHeight: 1.55, marginBottom: '0.4rem' }}>
                  <strong style={{ color: 'var(--a2)' }}>Best moment: </strong>{s.bestMoment}
                </p>
              )}

              {s.messageToClass && (
                <p style={{ fontSize: '0.76rem', lineHeight: 1.55 }}>
                  <strong style={{ color: 'var(--a1)' }}>To the class: </strong>{s.messageToClass}
                </p>
              )}
            </article>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Memories Stay Forever · Template by Sam · 2023 – 2026
        </p>
      </div>

      <style>{`
        .print-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1rem;
        }
        .print-card {
          border: 1px solid var(--glass-border);
          border-radius: var(--r-md);
          padding: 1rem 1.1rem;
          background: var(--glass-bg);
          break-inside: avoid;
        }
        @media print {
          @page { size: A4; margin: 12mm; }
          .print-page { padding: 0 !important; background: #fff !important; color: #111 !important; }
          .print-page .page-container { max-width: none !important; padding: 0 !important; }
          .print-cover { border-bottom: 1px solid #bbb !important; margin-bottom: 10mm !important; }
          .print-cover .eyebrow, .print-cover p, .print-card p, .print-card h2, .print-card strong { color: #111 !important; }
          .print-grid { grid-template-columns: 1fr 1fr !important; gap: 6mm !important; }
          .print-card {
            background: #fff !important;
            border: 1px solid #ccc !important;
            border-radius: 4px !important;
            padding: 4mm !important;
            break-inside: avoid;
          }
          .print-card img { border: 1px solid #ddd !important; }
        }
      `}</style>
    </main>
  );
}
