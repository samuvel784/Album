import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import FriendshipSection from '../components/FriendshipSection';
import StudentCarousel from '../components/StudentCarousel';
import ScrollProgress from '../components/ScrollProgress';
import { CarouselSkeleton } from '../components/SkeletonLoader';
import { getLocalStudents } from '../utils/api';

export default function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLocalStudents()
      .then(setStudents)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <ScrollProgress />
      <HeroSection />
      <FriendshipSection />

      {/* Student carousel */}
      {loading ? (
        <section style={{ padding: 'var(--space-3xl) 0' }}>
          <div className="page-container" style={{ marginBottom: '2rem' }}>
            <div className="shimmer" style={{ height: 18, width: 100, background: 'rgba(232,143,160,0.15)', borderRadius: 8, marginBottom: '0.8rem' }} />
            <div className="shimmer" style={{ height: 46, width: 260, background: 'rgba(255,255,255,0.05)', borderRadius: 10 }} />
          </div>
          <CarouselSkeleton count={8} />
        </section>
      ) : (
        <StudentCarousel students={students} />
      )}

      {/* Media navigation buttons */}
      <section style={{ padding: 'var(--space-2xl) 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, rgba(212,168,83,0.04), transparent 65%)' }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '2rem' }}
          >
            <p style={{
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--rose)',
              marginBottom: '0.5rem',
            }}>
              Explore Our Memories
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              display: 'flex',
              gap: '1.5rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/images" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(232,143,160,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="media-btn media-btn-images"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '1.1rem 2.2rem',
                  background: 'linear-gradient(135deg, rgba(232,143,160,0.18), rgba(176,159,232,0.12))',
                  border: '1px solid rgba(232,143,160,0.4)',
                  borderRadius: '60px',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>🖼️</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600 }}>
                  Images
                </span>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ marginLeft: '0.3rem', opacity: 0.7 }}>
                  <path d="M7 4l6 5-6 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.button>
            </Link>

            <Link to="/videos" style={{ textDecoration: 'none' }}>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(212,168,83,0.5)' }}
                whileTap={{ scale: 0.97 }}
                className="media-btn media-btn-videos"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '1.1rem 2.2rem',
                  background: 'linear-gradient(135deg, rgba(212,168,83,0.18), rgba(232,143,160,0.1))',
                  border: '1px solid rgba(212,168,83,0.4)',
                  borderRadius: '60px',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                }}
              >
                <span style={{ fontSize: '1.5rem' }}>🎬</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 600 }}>
                  Videos
                </span>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ marginLeft: '0.3rem', opacity: 0.7 }}>
                  <path d="M7 4l6 5-6 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Closing quote */}
      <section style={{ padding: 'var(--space-3xl) 0', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse at 50% 50%, rgba(212,168,83,0.04), transparent 65%)' }} />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', fontWeight: 500, lineHeight: 1.25, letterSpacing: '-0.01em', color: 'var(--text-secondary)', maxWidth: '22ch', margin: '0 auto 1.5rem' }}>
              "Every face here is a chapter.<br />
              <em className="gradient-text" style={{ fontStyle: 'italic' }}>Every name, a memory."</em>
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', letterSpacing: '0.05em' }}>
              — Class of 2023–2026
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}