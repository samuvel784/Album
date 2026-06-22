import React, { useRef, useEffect, useState, useCallback } from 'react';
import { fetchImageAsBitmap, drawWatermark } from '../utils/secureMedia';

export default function SecureImage({ src, alt, style = {}, className = '' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [imgAspect, setImgAspect] = useState(null);
  const [boxSize, setBoxSize] = useState(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setBoxSize({ width, height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    setLoading(true);
    setError(false);

    fetchImageAsBitmap(src)
      .then((bitmap) => {
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(bitmap, 0, 0);
        drawWatermark(ctx, bitmap.width, bitmap.height);
        setImgAspect(bitmap.width / bitmap.height);
        bitmap.close();
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [src]);

  const handleRetry = useCallback(() => {
    setError(false);
    setLoading(true);
  }, []);

  let canvasFillStyle = { width: '100%', height: 'auto' };
  if (imgAspect && boxSize) {
    const containerAspect = boxSize.width / boxSize.height;
    if (imgAspect > containerAspect) {
      canvasFillStyle = { width: 'auto', height: '100%' };
    }
  }

  return (
    <div
      ref={containerRef}
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        cursor: 'pointer',
        borderRadius: 'var(--r-md)',
        transform: isHovered ? 'scale(1.03)' : 'scale(1)',
        boxShadow: isHovered ? 'inset 0 0 0 2px var(--gold), 0 12px 40px rgba(0,0,0,0.4)' : 'none',
        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
        ...style,
      }}
    >
      {loading && !error && (
        <div style={{
          width: '100%',
          aspectRatio: '4/3',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--r-md)',
        }} className="shimmer" />
      )}
      {error && (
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
          <span style={{ fontSize: '0.8rem', color: 'var(--rose)' }}>Failed to load</span>
          <button
            onClick={handleRetry}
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
      )}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        borderRadius: 'var(--r-md)', pointerEvents: 'none',
      }}>
        <canvas
          ref={canvasRef}
          style={{
            display: loading || error ? 'none' : 'block',
            flexShrink: 0,
            ...canvasFillStyle,
          }}
        />
      </div>
    </div>
  );
}
