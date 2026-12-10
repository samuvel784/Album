import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { students } from '../data/students';
import { useFavorites } from '../context/FavoritesContext';
import StudentCard from '../components/StudentCard';
import BackupControls from '../components/BackupControls';
import { SectionHeading, Icon, EmptyState } from '../components/ui';
import { usePageMeta } from '../utils/usePageMeta';

export default function Favorites() {
  usePageMeta({
    title: 'Memory book',
    description: 'Your favourite faces, saved privately on this device.',
  });

  const { favorites } = useFavorites();

  const saved = useMemo(
    () => students.filter((s) => favorites.includes(s.id)),
    [favorites]
  );

  return (
    <main style={{ paddingTop: 100, paddingBottom: '6rem', minHeight: '100vh' }}>
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '1.2rem' }}>
          <Link to="/" className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" size={15} /> Home
          </Link>
        </motion.div>

        <SectionHeading
          eyebrow="Saved on this device"
          title="My memory"
          accent="book"
          description="Your favourite faces, kept privately in the browser on this device."
        />

        <BackupControls />

        {saved.length === 0 ? (
          <EmptyState
            icon="♡"
            title="Your memory book is empty"
            description="Tap the heart on any student card to keep them here."
            action={<Link to="/students" className="btn btn-primary">Browse students <Icon name="arrowRight" size={15} /></Link>}
          />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: '1rem' }}>
            {saved.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.03 }}>
                <StudentCard student={s} fluid />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
