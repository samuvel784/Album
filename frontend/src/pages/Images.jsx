import React, { useState, useEffect, memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import mediaData from '../data/media.json';
import MediaWrapper from '../components/MediaWrapper';

const ImageItem = memo(function ImageItem({ image, index }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const imageSrc = image.src;

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    setHasError(false);
  }, []);

  const handleError = useCallback(() => {
    setHasError(true);
    setIsLoaded(true);
  }, []);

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
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!isLoaded && !hasError && (
        <div style={{
          width: '100%',
          aspectRatio: '4/3',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--r-md)',
          marginBottom: '0.75rem',
        }} />
      )}
      
      {hasError ? (
        <div style={{
          width: '100%',
          aspectRatio: '4/3',
          background: 'rgba(232,143,160,0.1)',
          border: '1px solid rgba(232,143,160,0.2)',
          borderRadius: 'var(--r-md)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          padding: '1rem',
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--rose)" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span style={{ fontSize: '0.8rem', color: 'var(--rose)' }}>
            Failed to load
          </span>
          <button
            onClick={() => {
              setHasError(false);
              setIsLoaded(false);
            }}
            style={{
              background: 'transparent',
              border: '1px solid var(--rose)',
              color: 'var(--rose)',
              padding: '0.3rem 0.6rem',
              borderRadius: 'var(--r-md)',
              fontSize: '0.7rem',
              cursor: 'pointer',
            }}
          >
            Retry
          </button>
        </div>
      ) : (
        <MediaWrapper type="image">
          <motion.img
            src={imageSrc}
            alt=""
            loading="lazy"
            onLoad={handleLoad}
            onError={handleError}
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.25 }}
            style={{
              width: '100%',
              display: 'block',
              borderRadius: 'var(--r-md)',
              marginBottom: '0.75rem',
              cursor: 'pointer',
              boxShadow: isHovered ? '0 12px 40px rgba(0,0,0,0.4)' : 'none',
            }}
          />
        </MediaWrapper>
      )}
    </motion.div>
  );
});

export default function Images() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    if (mediaData?.gallery) {
      setImages(mediaData.gallery);
      console.log('Loaded gallery images:', mediaData.gallery);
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
