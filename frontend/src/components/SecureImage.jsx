import React, { useRef, useEffect, useState } from 'react';
import { fetchImageAsCanvas } from '../utils/secureMedia';

export default function SecureImage({ src, alt, style = {}, className = '' }) {
  const canvasRef = useRef(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    setLoading(true);
    setError(false);

    fetchImageAsCanvas(src)
      .then((canvas) => {
        if (cancelled) return;
        const container = containerRef.current;
        if (!container) return;
        container.innerHTML = '';
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        canvas.style.display = 'block';
        canvas.style.borderRadius = 'var(--r-md)';
        container.appendChild(canvas);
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
      ref={containerRef}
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
    </div>
  );
}
