import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import MediaWrapper from './MediaWrapper';

export default function Image({
  src,
  alt = '',
  style = {},
  onLoad,
  onError,
  showSkeleton = true,
  skeletonHeight = '200px',
  errorMessage = 'Failed to load image',
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleLoad = useCallback(() => {
    setIsLoaded(true);
    setHasError(false);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setHasError(true);
    setIsLoaded(true);
    onError?.();
  }, [onError]);

  const handleRetry = useCallback(() => {
    setHasError(false);
    setIsLoaded(false);
  }, []);

  return (
    <div
      style={{ position: 'relative', overflow: 'hidden', ...style }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {showSkeleton && !isLoaded && !hasError && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            width: '100%',
            height: skeletonHeight,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 'var(--r-md)',
          }}
        />
      )}

      {hasError ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            width: '100%',
            height: skeletonHeight,
            background: 'rgba(232,143,160,0.1)',
            border: '1px solid rgba(232,143,160,0.2)',
            borderRadius: 'var(--r-md)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '1rem',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--rose)" strokeWidth="1.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span style={{ fontSize: '0.8rem', color: 'var(--rose)', textAlign: 'center' }}>
            {errorMessage}
          </span>
          <button
            onClick={handleRetry}
            style={{
              background: 'transparent',
              border: '1px solid var(--rose)',
              color: 'var(--rose)',
              padding: '0.4rem 0.8rem',
              borderRadius: 'var(--r-md)',
              fontSize: '0.75rem',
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
        </motion.div>
      ) : (
        <MediaWrapper type="image">
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            onLoad={handleLoad}
            onError={handleError}
            animate={{ 
              opacity: isLoaded ? 1 : 0,
              scale: isHovered ? 1.02 : 1 
            }}
            transition={{ duration: 0.3 }}
            style={{
              width: '100%',
              display: isLoaded ? 'block' : 'none',
              borderRadius: 'var(--r-md)',
              ...style,
            }}
            {...props}
          />
        </MediaWrapper>
      )}
    </div>
  );
}

export function ImageSkeleton({ height = '200px', style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        width: '100%',
        height,
        background: 'rgba(255,255,255,0.05)',
        borderRadius: 'var(--r-md)',
        ...style,
      }}
      className="shimmer"
    />
  );
}