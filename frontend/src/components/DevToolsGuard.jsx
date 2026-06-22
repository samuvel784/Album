import React, { useEffect, useState } from 'react';

export default function DevToolsGuard() {
  const [devToolsOpen, setDevToolsOpen] = useState(false);

  useEffect(() => {
    const threshold = 160;

    const checkDevTools = () => {
      const widthDiff = window.outerWidth - window.innerWidth;
      const heightDiff = window.outerHeight - window.innerHeight;
      return widthDiff > threshold || heightDiff > threshold;
    };

    const interval = setInterval(() => {
      setDevToolsOpen(checkDevTools());
    }, 500);

    return () => clearInterval(interval);
  }, []);

  if (!devToolsOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg-base)',
      gap: '1.5rem',
      padding: '2rem',
      textAlign: 'center',
    }}>
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
        color: 'var(--text-primary)',
        maxWidth: 500,
      }}>
        Developer Tools Detected
      </h2>
      <p style={{
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
        maxWidth: 420,
        lineHeight: 1.7,
      }}>
        For security reasons, developer tools are disabled while viewing this content.
        Please close DevTools to continue.
      </p>
      <span style={{
        color: 'var(--text-muted)',
        fontSize: '0.75rem',
        fontFamily: 'var(--font-body)',
      }}>
        This content is protected
      </span>
    </div>
  );
}
