import React, { useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import mediaData from '../data/media.json';
import SecureImage from '../components/SecureImage';

const ImageItem = memo(function ImageItem({ image, index }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{
        width: '100%',
        breakInside: 'avoid',
        marginBottom: '0.75rem',
      }}
    >
      <SecureImage
        src={image.src}
        alt=""
        style={{
          width: '100%',
          borderRadius: 'var(--r-md)',
        }}
      />
    </motion.div>
  );
});

export default function Images() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (mediaData?.gallery) {
      setImages(mediaData.gallery);
    }
  }, []);

  return (
    <main style={{ paddingTop: 100, paddingBottom: '6rem', minHeight: '100vh' }}>
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 20% 20%, rgba(232,143,160,0.04), transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(212,168,83,0.04), transparent 50%)',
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
            Images
          </h1>
        </motion.div>

        {images.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              textAlign: 'center',
              padding: '5rem 1rem',
              color: 'var(--text-muted)',
            }}
          >
            <p style={{ fontSize: '1.1rem' }}>No images yet</p>
          </motion.div>
        ) : (
          <div className="images-masonry">
            {images.map((image, i) => (
              <ImageItem key={image.id} image={image} index={i} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        .images-masonry {
          column-count: 3;
          column-gap: 0.75rem;
        }
        @media (max-width: 900px) {
          .images-masonry {
            column-count: 2;
          }
        }
        @media (max-width: 600px) {
          .images-masonry {
            column-count: 1;
          }
        }
      `}</style>
    </main>
  );
}
