import React, { useState } from 'react';

/**
 * SecureImage — lightweight image with a CSS watermark overlay.
 * (Replaces the previous canvas-based approach: same deterrence, far cheaper.)
 */
export default function SecureImage({ src, alt = '', style = {}, className = '', eager = false, width, height }) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error) {
    return (
      <div
        style={{
          width: '100%',
          aspectRatio: '4 / 3',
          display: 'grid',
          placeItems: 'center',
          gap: '0.4rem',
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--r-md)',
          color: 'var(--text-muted)',
          fontSize: '0.8rem',
          ...style,
        }}
      >
        Image unavailable
      </div>
    );
  }

  return (
    <div className={`watermarked ${className}`} style={{ position: 'relative', borderRadius: 'var(--r-md)', overflow: 'hidden', ...style }}>
      {!loaded && (
        <div
          className="shimmer"
          style={{ width: '100%', aspectRatio: '4 / 3', borderRadius: 'inherit' }}
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        draggable="false"
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        style={{
          width: '100%',
          display: loaded ? 'block' : 'none',
          borderRadius: 'inherit',
        }}
      />
    </div>
  );
}
