import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import mediaData from '../data/media.json';
import { Icon } from './ui';
import { useFocusTrap } from '../utils/useFocusTrap';

const albumById = Object.fromEntries((mediaData.albums || []).map((a) => [a.id, a]));

const IMAGE_MS = 5000;

export default function Slideshow({ items = [], initialIndex = 0, onClose }) {
  const [index, setIndex] = useState(initialIndex);
  const [paused, setPaused] = useState(false);
  const dialogRef = useRef(null);
  const item = items[index];

  const next = useCallback(() => setIndex((i) => (i + 1) % Math.max(items.length, 1)), [items.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + items.length) % Math.max(items.length, 1)), [items.length]);

  useFocusTrap(dialogRef, true, onClose);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === ' ') {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [next, prev]);

  useEffect(() => {
    if (!item || item.type !== 'image' || paused) return undefined;
    const t = window.setTimeout(next, IMAGE_MS);
    return () => window.clearTimeout(t);
  }, [index, item, paused, next]);

  if (!item) return null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Yearbook slideshow: ${item.title}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10003,
        background: 'rgba(3,3,10,0.98)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.8rem',
          padding: '1rem 1.2rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <span style={{ color: '#e0b66a', fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600 }}>
          Yearbook slideshow
        </span>
        <span style={{ marginLeft: 'auto', color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          style={{ color: '#fff' }}
        >
          {paused ? <Icon name="play" size={16} fill="currentColor" /> : <span style={{ letterSpacing: 2, fontSize: 13 }}>❚❚</span>}
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-icon"
          onClick={onClose}
          aria-label="Close slideshow"
          style={{ color: '#fff' }}
        >
          <Icon name="close" size={20} />
        </button>
      </div>

      <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(0.5rem, 2vw, 1.5rem)', minHeight: 0 }}>
        {item.type === 'image' ? (
          <img
            src={item.src}
            alt={item.alt || item.title}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: 14, boxShadow: '0 30px 90px rgba(0,0,0,0.65)' }}
          />
        ) : (
          <video
            key={item.id}
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            onEnded={next}
            style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: 14, background: '#000' }}
          />
        )}

        <button
          type="button"
          onClick={prev}
          aria-label="Previous memory"
          className="btn btn-ghost btn-icon"
          style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#fff', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)' }}
        >
          <Icon name="arrowLeft" size={20} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next memory"
          className="btn btn-ghost btn-icon"
          style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: '#fff', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.22)' }}
        >
          <Icon name="arrowRight" size={20} />
        </button>
      </div>

      <div style={{ padding: '0.9rem 1.4rem 1.3rem', textAlign: 'center' }}>
        <p className="font-display" style={{ color: '#fff', fontSize: '1.4rem', lineHeight: 1.2 }}>
          {item.title}
        </p>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem', marginTop: '0.2rem' }}>
          {albumById[item.album]?.label} · {item.date}
        </p>
        <div aria-hidden="true" style={{ height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.12)', marginTop: '0.8rem', overflow: 'hidden' }}>
          {item.type === 'image' ? (
            <div
              key={index}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #e0b66a, #ef9bad)',
                animation: `ss-progress ${IMAGE_MS}ms linear forwards`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
            />
          ) : (
            <div style={{ height: '100%', width: '100%', background: 'rgba(255,255,255,0.25)' }} />
          )}
        </div>
      </div>

      <style>{`@keyframes ss-progress { from { width: 0%; } to { width: 100%; } }`}</style>
    </div>,
    document.body
  );
}
