import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { students } from '../data/students';
import StudentCard from '../components/StudentCard';
import { SectionHeading, Icon, EmptyState } from '../components/ui';
import { usePageMeta } from '../utils/usePageMeta';

const SORTS = [
  { id: 'id', label: 'Class order' },
  { id: 'name', label: 'Name A–Z' },
];

export default function Students() {
  usePageMeta({
    title: 'Students',
    description: `Meet all ${students.length} members of the 2023–2026 Computer Applications batch.`,
  });

  const [query, setQuery] = useState('');
  const [view, setView] = useState('grid');
  const [sort, setSort] = useState('id');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = students.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        (s.tagline || '').toLowerCase().includes(q) ||
        String(s.id).includes(q)
    );
    if (sort === 'name') out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [query, sort]);

  return (
    <main style={{ paddingTop: 100, paddingBottom: '6rem', minHeight: '100vh' }}>
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '1.2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" size={15} /> Home
          </Link>
          <Link to="/print" className="btn btn-ghost btn-sm">
            <Icon name="download" size={14} /> Print yearbook
          </Link>
        </motion.div>

        <SectionHeading
          eyebrow={`${students.length} members`}
          title="Meet the"
          accent="class"
          description="Every name, every story. Search, sort and switch between grid and carousel."
        />

        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: 320 }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex' }}>
              <Icon name="search" size={16} />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, tagline or number…"
              className="input-field"
              style={{ paddingLeft: '2.2rem' }}
              aria-label="Search students"
            />
          </div>

          <div style={{ display: 'flex', gap: '0.35rem' }}>
            {SORTS.map((s) => (
              <button key={s.id} className="chip" data-active={sort === s.id} onClick={() => setSort(s.id)}>
                {s.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.35rem', marginLeft: 'auto' }}>
            <button className="btn btn-ghost btn-icon" data-active={view === 'grid'} onClick={() => setView('grid')} aria-label="Grid view" aria-pressed={view === 'grid'} style={view === 'grid' ? activeBtn : undefined}>
              <Icon name="grid" size={17} />
            </button>
            <button className="btn btn-ghost btn-icon" onClick={() => setView('carousel')} aria-label="Carousel view" aria-pressed={view === 'carousel'} style={view === 'carousel' ? activeBtn : undefined}>
              <Icon name="rows" size={17} />
            </button>
          </div>
        </div>

        {list.length === 0 ? (
          <EmptyState icon="🔍" title="No matches" description={`No students match “${query}”.`} action={<button className="btn btn-soft" onClick={() => setQuery('')}>Clear search</button>} />
        ) : view === 'grid' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '1rem' }}>
            {list.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: Math.min(i * 0.02, 0.4) }}>
                <StudentCard student={s} fluid />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="no-scrollbar" style={{ display: 'flex', gap: '1rem', overflowX: 'auto', padding: '0.5rem 0 1rem', scrollSnapType: 'x mandatory' }}>
            {list.map((s) => (
              <div key={s.id} style={{ scrollSnapAlign: 'start' }}>
                <StudentCard student={s} />
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

const activeBtn = { borderColor: 'color-mix(in srgb, var(--a1) 55%, transparent)', color: 'var(--a1)' };
