import React, { useRef, useState } from 'react';
import { Icon } from './ui';

/**
 * SecureVideo — lightweight native video with a custom play affordance
 * and a CSS watermark. No full-file blob fetching (much faster).
 */
export default function SecureVideo({ src, style = {}, poster, playing, onPlay }) {
  // `poster` is generated from the video so the tile renders without fetching the file.
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);

  const begin = () => {
    const v = videoRef.current;
    if (!v) return;
    setStarted(true);
    v.play().catch(() => {});
    onPlay?.();
  };

  if (error) {
    return (
      <div
        style={{
          width: '100%',
          aspectRatio: '16 / 9',
          display: 'grid',
          placeItems: 'center',
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--r-md)',
          color: 'var(--text-muted)',
          fontSize: '0.82rem',
          ...style,
        }}
      >
        Video unavailable
      </div>
    );
  }

  return (
    <div className="watermarked" style={{ position: 'relative', borderRadius: 'var(--r-md)', overflow: 'hidden', background: '#000', ...style }}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="none"
        controls={started}
        onError={() => setError(true)}
        style={{ width: '100%', display: 'block', borderRadius: 'inherit' }}
      />
      {!started && !playing && (
        <button
          onClick={begin}
          aria-label="Play video"
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            background: 'linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0.1))',
            color: '#fff',
          }}
        >
          <span
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              background: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.3)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <Icon name="play" size={22} fill="currentColor" />
          </span>
        </button>
      )}
    </div>
  );
}
