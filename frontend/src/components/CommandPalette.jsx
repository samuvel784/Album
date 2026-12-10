import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { students } from '../data/students';
import mediaData from '../data/media.json';
import { getAvatarDataUrl } from '../utils/avatarGenerator';
import { useFocusTrap } from '../utils/useFocusTrap';
import { Icon } from './ui';

export function openCommandPalette() {
  window.dispatchEvent(new Event('msf:open-command'));
}

const PAGES = [
  { id: 'p-home', label: 'Home', hint: 'Hero & story', to: '/', icon: '✦' },
  { id: 'p-students', label: 'All students', hint: 'The full class', to: '/students', icon: '👥' },
  { id: 'p-gallery', label: 'Gallery', hint: 'Photos & videos', to: '/gallery', icon: '🖼️' },
  { id: 'p-favorites', label: 'My memory book', hint: 'Saved students', to: '/favorites', icon: '♡' },
  { id: 'p-settings', label: 'Settings', hint: 'Theme, accent, local data', to: '/settings', icon: '⚙️' },
  { id: 'p-print', label: 'Print yearbook', hint: 'Export a keepsake', to: '/print', icon: '🖨️' },
];

export default function CommandPalette() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);

  const show = useCallback(() => {
    setQuery('');
    setActive(0);
    setOpen(true);
  }, []);

  useFocusTrap(dialogRef, open, () => setOpen(false));

  useEffect(() => {
    const onOpen = () => show();
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) setOpen(false);
        else show();
      }
    };
    window.addEventListener('msf:open-command', onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('msf:open-command', onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, show]);

  useEffect(() => {
    if (!open) return undefined;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(t);
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pages = PAGES.filter((p) => !q || p.label.toLowerCase().includes(q));
    const albums = (mediaData.albums || [])
      .filter((a) => a.id !== 'all' && (!q || a.label.toLowerCase().includes(q)))
      .map((a) => ({ id: `a-${a.id}`, label: a.label, hint: 'Album', to: `/gallery?album=${a.id}`, icon: a.icon }));
    const people = students
      .filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          String(s.id).includes(q) ||
          (s.tagline || '').toLowerCase().includes(q) ||
          (s.bio || '').toLowerCase().includes(q) ||
          (s.quote || '').toLowerCase().includes(q) ||
          (s.bestMoment || '').toLowerCase().includes(q) ||
          (s.messageToClass || '').toLowerCase().includes(q)
      )
      .slice(0, q ? 8 : 5)
      .map((s) => ({
        id: `s-${s.id}`,
        label: s.name,
        hint: s.tagline || 'Student',
        to: `/student/${s.id}`,
        avatar: getAvatarDataUrl(s.name, s.id),
      }));

    return [
      ...(people.length ? [{ group: 'Students', items: people }] : []),
      { group: 'Albums', items: albums },
      { group: 'Pages', items: pages },
    ].filter((g) => g.items.length);
  }, [query]);

  const flat = useMemo(() => results.flatMap((g) => g.items), [results]);
  const total = flat.length;
  const activeIndex = Math.min(active, Math.max(0, total - 1));

  const go = (item) => {
    if (!item) return;
    setOpen(false);
    navigate(item.to);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(total, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => (a - 1 + Math.max(total, 1)) % Math.max(total, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(flat[activeIndex]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10001,
            background: 'rgba(3, 3, 10, 0.72)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            padding: 'clamp(3rem, 12vh, 8rem) 1rem 1rem',
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search the archive"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: 640,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--glass-border)',
              borderRadius: 'var(--r-lg)',
              boxShadow: 'var(--shadow-lift)',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.95rem 1.1rem', borderBottom: '1px solid var(--glass-border)' }}>
              <Icon name="search" size={19} style={{ color: 'var(--text-muted)' }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search students, albums, pages…"
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'var(--text-primary)',
                  fontSize: 'var(--fs-base)',
                  fontFamily: 'var(--font-body)',
                }}
              />
              <kbd style={kbdStyle}>ESC</kbd>
            </div>

            <div style={{ maxHeight: '56vh', overflowY: 'auto', padding: '0.5rem' }}>
              {flat.length === 0 && (
                <p style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: 'var(--fs-sm)' }}>
                  No results for “{query}”
                </p>
              )}
              {results.map((group) => (
                <div key={group.group} style={{ marginBottom: '0.35rem' }}>
                  <p style={{ fontSize: '0.62rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-muted)', padding: '0.5rem 0.75rem 0.3rem', fontWeight: 600 }}>
                    {group.group}
                  </p>
                  {group.items.map((item) => {
                    runningIndex += 1;
                    const isActive = runningIndex === activeIndex;
                    const idx = runningIndex;
                    return (
                      <button
                        key={item.id}
                        onMouseEnter={() => setActive(idx)}
                        onClick={() => go(item)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.7rem',
                          width: '100%',
                          textAlign: 'left',
                          padding: '0.6rem 0.75rem',
                          borderRadius: 'var(--r-sm)',
                          background: isActive ? 'color-mix(in srgb, var(--a1) 14%, transparent)' : 'transparent',
                          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                          transition: 'background 0.12s ease',
                        }}
                      >
                        {item.avatar ? (
                          <img src={item.avatar} alt="" width={28} height={28} style={{ borderRadius: '50%', flexShrink: 0 }} />
                        ) : (
                          <span style={{ width: 28, textAlign: 'center', fontSize: '1rem', flexShrink: 0 }}>{item.icon}</span>
                        )}
                        <span style={{ flex: 1, minWidth: 0 }}>
                          <span style={{ display: 'block', fontSize: 'var(--fs-sm)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.label}
                          </span>
                          <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.hint}
                          </span>
                        </span>
                        {isActive && <Icon name="arrowRight" size={15} style={{ opacity: 0.7 }} />}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', padding: '0.6rem 1rem', borderTop: '1px solid var(--glass-border)', fontSize: '0.66rem', color: 'var(--text-muted)' }}>
              <span><kbd style={kbdStyle}>↑</kbd> <kbd style={kbdStyle}>↓</kbd> navigate</span>
              <span><kbd style={kbdStyle}>↵</kbd> open</span>
              <span style={{ marginLeft: 'auto' }}>{total} result{total === 1 ? '' : 's'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const kbdStyle = {
  display: 'inline-block',
  padding: '0.1rem 0.4rem',
  borderRadius: 5,
  border: '1px solid var(--glass-border)',
  background: 'var(--glass-bg)',
  fontSize: '0.62rem',
  fontFamily: 'var(--font-body)',
  color: 'var(--text-muted)',
  lineHeight: 1.5,
};
