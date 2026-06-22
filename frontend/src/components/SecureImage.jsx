import React, { useRef, useEffect, useState } from 'react';
import { fetchImageAsBitmap, drawWatermark } from '../utils/secureMedia';

export default function SecureImage({ src, alt, style = {}, className = '' }) {
  const canvasRef = useRef(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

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
        bitmap.close();
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div
      className={className}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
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
        </div>
      )}
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: 'auto',
          display: loading || error ? 'none' : 'block',
          borderRadius: 'var(--r-md)',
        }}
      />
    </div>
  );
}
