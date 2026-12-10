import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import FriendshipSection from '../components/FriendshipSection';
import StudentCarousel from '../components/StudentCarousel';
import AlbumPreview from '../components/AlbumPreview';
import FreelanceSection from '../components/FreelanceSection';
import ScrollProgress from '../components/ScrollProgress';
import { students } from '../data/students';
import { usePageMeta } from '../utils/usePageMeta';

export default function Home() {
  usePageMeta({
    title: 'Home',
    description: 'A members-only digital yearbook for the 2023–2026 Computer Applications batch.',
  });

  return (
    <main>
      <ScrollProgress />
      <HeroSection />
      <FriendshipSection />
      <StudentCarousel students={students} />
      <AlbumPreview />
      <FreelanceSection />

      <section className="section" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(ellipse 60% 60% at 50% 50%, color-mix(in srgb, var(--a1) 8%, transparent), transparent 65%)',
          }}
        />
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(1.8rem, 4vw, 3.2rem)',
                fontWeight: 500,
                lineHeight: 1.25,
                letterSpacing: '-0.01em',
                color: 'var(--text-secondary)',
                maxWidth: '24ch',
                margin: '0 auto 1.2rem',
              }}
            >
              “Every face here is a chapter.
              <br />
              <em className="gradient-text" style={{ fontStyle: 'italic' }}>Every name, a memory.”</em>
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: 'var(--fs-sm)', letterSpacing: '0.06em' }}>
              — Class of 2023–2026
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
