import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import mediaData from '../data/media.json';
import { SectionHeading, Icon, EmptyState } from '../components/ui';
import Slideshow from '../components/Slideshow';
import { usePageMeta } from '../utils/usePageMeta';
import { useFocusTrap } from '../utils/useFocusTrap';

const albumById = Object.fromEntries((mediaData.albums || []).map((a) => [a.id, a]));

const allMedia = [
  ...(mediaData.gallery || []).map((m) => ({ ...m, type: 'image' })),
  ...(mediaData.videos || []).map((m) => ({ ...m, type: 'video' })),
];

const altFor = (item) => item.alt || item.title || 'A memory from the batch';

/* ── Image tile ─────────────────────────────────────────────── */
function ImageTile({ item, index, onOpen }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
      onClick={() => onOpen(item)}
      className="media-tile"
      aria-label={`Open ${item.title}`}
      type="button"
    >
      <img
        src={item.src}
        alt={altFor(item)}
        width={item.width}
        height={item.height}
        loading="lazy"
        decoding="async"
      />
      <div className="media-overlay">
        <span className="badge badge-gold" style={{ fontSize: '0.58rem', padding: '0.16rem 0.5rem' }}>
          {albumById[item.album]?.label || 'Photo'}
        </span>
        <p className="font-display" style={{ fontSize: '1rem', color: '#fff', marginTop: '0.35rem', lineHeight: 1.2 }}>
          {item.title}
        </p>
      </div>
    </motion.button>
  );
}

/* ── Video tile (poster image only — no media file fetched) ─── */
function VideoTile({ item, index, onOpen }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      onClick={() => onOpen(item)}
      className="video-tile"
      aria-label={`Play ${item.title}`}
      type="button"
    >
      <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: '#000' }}>
        <img
          src={item.poster || item.src}
          alt={altFor(item)}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <span className="video-play">
          <Icon name="play" size={22} fill="currentColor" />
        </span>
        <span style={{ position: 'absolute', top: 10, left: 10, fontSize: '0.62rem', padding: '0.16rem 0.5rem', borderRadius: 999, background: 'rgba(0,0,0,0.6)', color: '#fff', letterSpacing: '0.04em' }}>
          {item.date} · Video{item.duration ? ` · ${Math.round(item.duration)}s` : ''}
        </span>
      </div>
      <div style={{ padding: '0.85rem 1rem' }}>
        <p style={{ fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--a1)', fontWeight: 600, marginBottom: '0.25rem' }}>
          {albumById[item.album]?.label}
        </p>
        <h3 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.2 }}>
          {item.title}
        </h3>
      </div>
    </motion.button>
  );
}

/* ── Lightbox (portal + focus trap) ──────────────────────────── */
function Lightbox({ items, index, onClose, setIndex }) {
  const item = items[index];
  const [zoom, setZoom] = useState(false);
  const dialogRef = useRef(null);

  useFocusTrap(dialogRef, true, onClose);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') {
        setZoom(false);
        setIndex((i) => (i + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        setZoom(false);
        setIndex((i) => (i - 1 + items.length) % items.length);
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [items.length, setIndex]);

  if (!item) return null;

  const stop = (e) => e.stopPropagation();

  return createPortal(
    <div
      ref={dialogRef}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10002,
        background: 'rgba(3, 3, 10, 0.95)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(0.5rem, 3vw, 2rem)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <button type="button" onClick={onClose} aria-label="Close" className="lb-btn lb-close">
        <Icon name="close" size={22} />
      </button>

      <button
        type="button"
        onClick={(e) => { stop(e); setZoom(false); setIndex((i) => (i - 1 + items.length) % items.length); }}
        aria-label="Previous"
        className="lb-btn lb-prev"
      >
        <Icon name="arrowLeft" size={20} />
      </button>
      <button
        type="button"
        onClick={(e) => { stop(e); setZoom(false); setIndex((i) => (i + 1) % items.length); }}
        aria-label="Next"
        className="lb-btn lb-next"
      >
        <Icon name="arrowRight" size={20} />
      </button>

      <div onClick={stop} className="lb-content">
        {item.type === 'image' ? (
          <img
            src={item.src}
            alt={altFor(item)}
            onClick={() => setZoom((z) => !z)}
            className="lb-media"
            style={{
              cursor: zoom ? 'zoom-out' : 'zoom-in',
              transform: zoom ? 'scale(1.7)' : 'scale(1)',
            }}
          />
        ) : (
          <video
            key={item.id}
            src={item.src}
            poster={item.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="lb-media"
            style={{ aspectRatio: '16 / 9', objectFit: 'contain', background: '#000' }}
          />
        )}
        <div style={{ textAlign: 'center', marginTop: '0.7rem' }}>
          <p className="font-display" style={{ color: '#fff', fontSize: '1.2rem' }}>{item.title}</p>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.78rem' }} aria-live="polite">
            {albumById[item.album]?.label} · {item.date} · {index + 1} / {items.length}
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ── Timeline ────────────────────────────────────────────────── */
function Timeline({ items, onOpen }) {
  const byYear = useMemo(() => {
    const map = new Map();
    for (const item of items) {
      const year = item.date || 'Undated';
      if (!map.has(year)) map.set(year, []);
      map.get(year).push(item);
    }
    return Array.from(map.entries()).sort((a, b) => String(b[0]).localeCompare(String(a[0])));
  }, [items]);

  return (
    <div style={{ position: 'relative' }}>
      {byYear.map(([year, list], gi) => (
        <section key={year} style={{ marginBottom: '2.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
            <span
              className="font-display gradient-text"
              style={{ fontSize: '1.9rem', fontWeight: 600, lineHeight: 1 }}
            >
              {year}
            </span>
            <span style={{ flex: 1, height: 1, background: 'var(--glass-border)' }} />
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {list.length} {list.length === 1 ? 'memory' : 'memories'}
            </span>
          </div>

          <div style={{ display: 'grid', gap: '0.7rem' }}>
            {list.map((item, i) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onOpen(item)}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.04, 0.25) }}
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.7rem',
                  textAlign: 'left',
                  borderRadius: 'var(--r-md)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 110,
                    height: 68,
                    flexShrink: 0,
                    borderRadius: 'var(--r-sm)',
                    overflow: 'hidden',
                    background: '#000',
                    position: 'relative',
                  }}
                >
                  <img
                    src={item.type === 'video' ? item.poster || item.src : item.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {item.type === 'video' && (
                    <span style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: '#fff' }}>
                      <Icon name="play" size={16} fill="currentColor" />
                    </span>
                  )}
                </span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: '0.64rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--a1)', fontWeight: 600 }}>
                    {albumById[item.album]?.label}
                  </span>
                  <span className="font-display" style={{ display: 'block', fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.25, marginTop: '0.15rem' }}>
                    {item.title}
                  </span>
                  <span style={{ display: 'block', fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {item.date} · {item.type === 'video' ? 'Video' : 'Photo'}
                  </span>
                </span>
              </motion.button>
            ))}
          </div>
          {gi < byYear.length - 1 && <div style={{ height: 1, background: 'transparent' }} />}
        </section>
      ))}
    </div>
  );
}

export default function Gallery() {
  usePageMeta({
    title: 'Gallery',
    description: 'Photos and films from college life, trips, the workplace, events and candid days.',
  });

  const [params, setParams] = useSearchParams();
  const album = params.get('album') || 'all';
  const [query, setQuery] = useState('');
  const [view, setView] = useState('grid');
  const [lightbox, setLightbox] = useState(-1);
  const [slideshow, setSlideshow] = useState(-1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allMedia.filter((m) => {
      const inAlbum = album === 'all' || m.album === album;
      const inSearch =
        !q ||
        (m.title || '').toLowerCase().includes(q) ||
        (m.alt || '').toLowerCase().includes(q) ||
        (albumById[m.album]?.label || '').toLowerCase().includes(q);
      return inAlbum && inSearch;
    });
  }, [album, query]);

  const photos = filtered.filter((m) => m.type === 'image');
  const videos = filtered.filter((m) => m.type === 'video');

  const open = (item) => setLightbox(filtered.indexOf(item));

  const setAlbum = useCallback(
    (id) => {
      if (id === 'all') setParams({});
      else setParams({ album: id });
    },
    [setParams]
  );

  return (
    <main style={{ paddingTop: 100, paddingBottom: '6rem', minHeight: '100vh' }}>
      <div className="page-container">
        <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '1.2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" size={15} /> Home
          </Link>
          <Link to="/print" className="btn btn-ghost btn-sm">
            <Icon name="download" size={14} /> Print yearbook
          </Link>
        </motion.div>

        <SectionHeading
          eyebrow="The archive"
          title="Moments in"
          accent="motion"
          description="Photos and films from college life, trips, the workplace, events and candid days."
        >
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => setSlideshow(0)}
            disabled={!filtered.length}
          >
            <Icon name="play" size={15} fill="currentColor" /> Play yearbook
          </button>
        </SectionHeading>

        <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {(mediaData.albums || []).map((a) => (
              <button key={a.id} type="button" className="chip" data-active={album === a.id} onClick={() => setAlbum(a.id)}>
                <span aria-hidden="true">{a.icon}</span> {a.label}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', marginLeft: 'auto', minWidth: 170, flex: '1 1 190px', maxWidth: 260 }}>
            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', display: 'flex' }}>
              <Icon name="search" size={16} />
            </span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search memories…"
              className="input-field"
              style={{ paddingLeft: '2.2rem' }}
              aria-label="Search memories"
            />
          </div>

          <div style={{ display: 'flex', gap: '0.35rem' }}>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={() => setView('grid')}
              aria-label="Grid view"
              aria-pressed={view === 'grid'}
              style={view === 'grid' ? { borderColor: 'color-mix(in srgb, var(--a1) 55%, transparent)', color: 'var(--a1)' } : undefined}
            >
              <Icon name="grid" size={17} />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-icon"
              onClick={() => setView('timeline')}
              aria-label="Timeline view"
              aria-pressed={view === 'timeline'}
              style={view === 'timeline' ? { borderColor: 'color-mix(in srgb, var(--a1) 55%, transparent)', color: 'var(--a1)' } : undefined}
            >
              <Icon name="rows" size={17} />
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            icon="🖼️"
            title="Nothing here yet"
            description="No memories match this filter. Try another album or clear your search."
            action={<button className="btn btn-soft" onClick={() => { setQuery(''); setAlbum('all'); }}>Show all memories</button>}
          />
        ) : view === 'timeline' ? (
          <Timeline items={filtered} onOpen={open} />
        ) : (
          <>
            {photos.length > 0 && (
              <div className="masonry-grid" style={{ marginBottom: videos.length ? '2.5rem' : 0 }}>
                {photos.map((item, i) => (
                  <ImageTile key={`img-${item.id}`} item={item} index={i} onOpen={open} />
                ))}
              </div>
            )}

            {videos.length > 0 && (
              <section>
                <h2 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Icon name="film" size={20} /> Videos
                </h2>
                <div className="video-grid">
                  {videos.map((item, i) => (
                    <VideoTile key={`vid-${item.id}`} item={item} index={i} onOpen={open} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      {lightbox >= 0 && (
        <Lightbox items={filtered} index={lightbox} onClose={() => setLightbox(-1)} setIndex={setLightbox} />
      )}

      {slideshow >= 0 && (
        <Slideshow items={filtered} initialIndex={slideshow} onClose={() => setSlideshow(-1)} />
      )}

      <style>{`
        .media-tile { display:block; width:100%; position:relative; border-radius:var(--r-md); overflow:hidden; border:1px solid var(--glass-border); text-align:left; transition: transform .35s var(--ease-smooth), box-shadow .35s var(--ease-smooth), border-color .35s ease; }
        .media-tile:hover { transform: translateY(-4px) scale(1.01); box-shadow: var(--shadow-lift); border-color: color-mix(in srgb, var(--a1) 45%, transparent); }
        .media-tile img { width:100%; height:auto; display:block; transition: transform .5s var(--ease-smooth); }
        .media-tile:hover img { transform: scale(1.05); }
        .media-overlay { position:absolute; inset:auto 0 0 0; padding:.9rem .8rem .7rem; background:linear-gradient(to top, rgba(0,0,0,.82), transparent); opacity:0; transform:translateY(8px); transition:all .3s ease; }
        .media-tile:hover .media-overlay, .media-tile:focus-visible .media-overlay { opacity:1; transform:translateY(0); }

        .video-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:1rem; }
        .video-tile { background:var(--glass-bg); border:1px solid var(--glass-border); border-radius:var(--r-md); overflow:hidden; text-align:left; transition: transform .3s var(--ease-smooth), box-shadow .3s var(--ease-smooth), border-color .3s ease; }
        .video-tile:hover { transform:translateY(-4px); box-shadow:var(--shadow-lift); border-color:color-mix(in srgb, var(--a1) 45%, transparent); }
        .video-play { position:absolute; inset:0; display:grid; place-items:center; color:#fff; pointer-events:none; }
        .video-play svg { background:rgba(0,0,0,.5); border-radius:50%; padding:14px; box-sizing:content-box; border:1px solid rgba(255,255,255,.25); transition:transform .2s ease; }
        .video-tile:hover .video-play svg { transform:scale(1.1); }

        .lb-btn { position:fixed; z-index:10005; width:46px; height:46px; border-radius:50%; background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.25); color:#fff; display:grid; place-items:center; backdrop-filter:blur(6px); transition:background .2s ease; }
        .lb-btn:hover { background:rgba(255,255,255,.25); }
        .lb-close { top:1rem; right:1rem; }
        .lb-prev { left:1rem; top:50%; transform:translateY(-50%); }
        .lb-next { right:1rem; top:50%; transform:translateY(-50%); }
        .lb-content { max-width:92vw; max-height:90vh; display:flex; flex-direction:column; align-items:center; }
        .lb-media { max-width:92vw; max-height:76vh; border-radius:var(--r-md); box-shadow:0 30px 80px rgba(0,0,0,.6); transition:transform .3s ease; }
        @media (max-width:600px) {
          .lb-prev { left:.4rem; } .lb-next { right:.4rem; }
          .lb-media { max-height:66vh; }
        }
      `}</style>
    </main>
  );
}
