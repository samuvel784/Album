import React, { useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import mediaData from '../data/media.json';
import SecureVideo from '../components/SecureVideo';

const VideoItem = memo(function VideoItem({ video, index }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      whileHover={{ scale: 1.02 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        width: '100%',
        breakInside: 'avoid',
        marginBottom: '1rem',
      }}
    >
      <SecureVideo
        src={video.src}
        style={{ borderRadius: 'var(--r-md)' }}
      />
    </motion.div>
  );
});

export default function Videos() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    if (mediaData?.videos) {
      setVideos(mediaData.videos);
    }
  }, []);

  return (
    <main style={{ paddingTop: 100, paddingBottom: '6rem', minHeight: '100vh' }}>
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 30% 10%, rgba(212,168,83,0.04), transparent 50%), radial-gradient(ellipse at 70% 90%, rgba(232,143,160,0.04), transparent 50%)',
      }} />

      <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <Link to="/" className="btn btn-ghost" style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Back
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
          }}>
            Videos
          </h1>
        </motion.div>

        {videos.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '5rem 1rem',
              color: 'var(--text-muted)',
            }}
          >
            <p style={{ fontSize: '1.1rem' }}>No videos yet</p>
          </motion.div>
        ) : (
          <div style={{
            columnCount: 'auto',
            columnWidth: '400px',
            columnGap: '1rem',
          }}>
            {videos.map((video, i) => (
              <VideoItem key={video.id} video={video} index={i} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .page-container > div[style*="columnWidth"] {
            column-count: 1 !important;
          }
        }
      `}</style>
    </main>
  );
}
