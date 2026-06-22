import React, { useRef, useEffect, useState, useCallback } from 'react';
import { fetchVideoAsBlob, WATERMARK_TEXT } from '../utils/secureMedia';

export default function SecureVideo({ src, style = {}, playing, onPlay, onPause }) {
  const videoRef = useRef(null);
  const [blobUrl, setBlobUrl] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    setHasError(false);
    setIsLoaded(false);
    setIsPlaying(false);

    if (blobUrl) {
      URL.revokeObjectURL(blobUrl);
      setBlobUrl(null);
    }

    fetchVideoAsBlob(src)
      .then((url) => {
        if (!cancelled) setBlobUrl(url);
      })
      .catch(() => {
        if (!cancelled) setHasError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !blobUrl) return;
    if (playing === true) {
      video.play().catch(() => {});
    } else if (playing === false) {
      video.pause();
    }
  }, [playing, blobUrl]);

  useEffect(() => {
    if (!videoRef.current || !blobUrl || hasError) return;
    if (isHovering) {
      videoRef.current.play().catch(() => {});
    } else if (playing === undefined) {
      videoRef.current.pause();
    }
  }, [isHovering, hasError, blobUrl, playing]);

  useEffect(() => {
    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [blobUrl]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, []);

  const handlePlay = useCallback(() => {
    setIsPlaying(true);
    onPlay?.();
  }, [onPlay]);

  const handlePause = useCallback(() => {
    setIsPlaying(false);
    onPause?.();
  }, [onPause]);

  const handleLoaded = useCallback(() => setIsLoaded(true), []);
  const handleError = useCallback(() => setHasError(true), []);

  const handleRetry = useCallback(() => {
    setHasError(false);
    setIsLoaded(false);
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, []);

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 'var(--r-md)',
        background: 'rgba(0,0,0,0.2)',
        transform: isHovering ? 'scale(1.03)' : 'scale(1)',
        boxShadow: isHovering ? 'inset 0 0 0 2px var(--gold), 0 12px 40px rgba(0,0,0,0.4)' : 'none',
        transition: 'box-shadow 0.25s ease, transform 0.25s ease',
        ...style,
      }}
    >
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
        <>
          {!isLoaded && (
            <div style={{
              width: '100%',
              aspectRatio: '16/9',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 'var(--r-md)',
            }} className="shimmer" />
          )}
          <video
            ref={videoRef}
            src={blobUrl || undefined}
            playsInline
            preload="metadata"
            loop={false}
            onLoadedData={handleLoaded}
            onError={handleError}
            onPlay={handlePlay}
            onPause={handlePause}
            onClick={togglePlay}
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              cursor: 'pointer',
              objectFit: 'cover',
              borderRadius: 'var(--r-md)',
              opacity: isLoaded ? 1 : 0,
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 2,
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {!isPlaying && isLoaded && (
              <div style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                background: 'rgba(0,0,0,0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            )}
          </div>
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              zIndex: 3,
              pointerEvents: 'none',
              padding: '0.4rem 0.6rem',
            }}
          >
            <span style={{
              fontSize: '0.55rem',
              color: 'rgba(255,255,255,0.2)',
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: '0.04em',
              userSelect: 'none',
              textShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}>
              {WATERMARK_TEXT}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
