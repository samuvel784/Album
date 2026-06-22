import React, { useState, useEffect, useRef, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import mediaData from '../data/media.json';
import MediaWrapper from '../components/MediaWrapper';

const VideoItem = memo(function VideoItem({ video, index }) {
  const videoRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!videoRef.current || hasError) return;
    if (isHovering) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isHovering, hasError]);

  const handleClick = () => {
    if (!videoRef.current || hasError) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  const handleRetry = () => {
    setHasError(false);
    setIsLoaded(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      whileHover={{ scale: 1.03 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        width: '100%',
        breakInside: 'avoid',
        marginBottom: '1rem',
      }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {!isLoaded && !hasError && (
        <div style={{
          width: '100%',
          aspectRatio: '16/9',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--r-md)',
          marginBottom: '1rem',
        }} />
      )}

      {hasError ? (
        <div style={{
          width: '100%',
          aspectRatio: '16/9',
          background: 'rgba(232,143,160,0.1)',
          border: '1px solid rgba(232,143,160,0.2)',
          borderRadius: 'var(--r-md)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
          padding: '1rem',
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--rose)" strokeWidth="1.5">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          <span style={{ fontSize: '0.85rem', color: 'var(--rose)', textAlign: 'center' }}>
            Failed to load video
          </span>
          <button
            onClick={handleRetry}
            style={{
              background: 'transparent',
              border: '1px solid var(--rose)',
              color: 'var(--rose)',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--r-md)',
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              e.target.style.background = 'var(--rose)';
              e.target.style.color = 'var(--bg-base)';
            }}
            onMouseLeave={e => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'var(--rose)';
            }}
          >
            Retry
          </button>
        </div>
      ) : (
        <MediaWrapper type="video">
          <video
            ref={videoRef}
            src={video.src}
            muted={false}
            playsInline
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            preload="metadata"
            loop={false}
            onLoadedData={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            onClick={handleClick}
            style={{
              width: '100%',
              display: 'block',
              cursor: 'pointer',
              borderRadius: 'var(--r-md)',
              boxShadow: isHovering ? '0 12px 40px rgba(0,0,0,0.4)' : 'none',
              opacity: isLoaded ? 1 : 0,
            }}
          />
        </MediaWrapper>
      )}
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
