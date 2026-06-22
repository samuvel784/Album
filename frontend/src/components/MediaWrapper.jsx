import React from 'react';

export default function MediaWrapper({ children, type = 'image', aspectRatio }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {children}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      {type !== 'video' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
            padding: '0.5rem',
          }}
        >
          <span
            style={{
              fontSize: '0.6rem',
              color: 'rgba(255,255,255,0.25)',
              fontFamily: 'var(--font-body)',
              letterSpacing: '0.04em',
              userSelect: 'none',
              whiteSpace: 'nowrap',
              textShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}
          >
            Memories Stay Forever · 2023–2026
          </span>
        </div>
      )}
    </div>
  );
}
