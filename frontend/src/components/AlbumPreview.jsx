import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import mediaData from '../data/media.json';
import { SectionHeading, Icon } from './ui';

const previewFor = (albumId) => {
  const first = mediaData.gallery.find((g) => g.album === albumId);
  if (first) return first;
  const vid = mediaData.videos.find((v) => v.album === albumId);
  return vid ? { ...vid, alt: vid.alt } : null;
};

export default function AlbumPreview() {
  const albums = (mediaData.albums || []).filter((a) => a.id !== 'all');

  return (
    <section id="albums" className="section">
      <div className="page-container">
        <SectionHeading
          eyebrow="Explore by album"
          title="Every chapter,"
          accent="curated."
          description="Browse the archive the way you remember it — by the moments that mattered."
        >
          <Link to="/gallery" className="btn btn-ghost btn-sm">
            Open gallery <Icon name="arrowRight" size={15} />
          </Link>
        </SectionHeading>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {albums.map((album, i) => {
            const count =
              mediaData.gallery.filter((g) => g.album === album.id).length +
              mediaData.videos.filter((v) => v.album === album.id).length;
            const preview = previewFor(album.id);
            const img = preview ? (preview.poster || preview.src) : null;
            return (
              <motion.div
                key={album.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <Link
                  to={`/gallery?album=${album.id}`}
                  className="album-card"
                  style={{
                    display: 'block',
                    position: 'relative',
                    borderRadius: 'var(--r-lg)',
                    overflow: 'hidden',
                    border: '1px solid var(--glass-border)',
                    aspectRatio: '4 / 3',
                    background: 'var(--bg-elevated)',
                  }}
                >
                  {img && (
                    <img
                      src={img}
                      alt={preview?.alt || ''}
                      loading="lazy"
                      decoding="async"
                      width={preview?.width}
                      height={preview?.height}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  )}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(4,4,12,0.88) 0%, rgba(4,4,12,0.15) 55%, transparent 100%)',
                    }}
                  />
                  <div style={{ position: 'absolute', inset: 'auto 0 0 0', padding: '1.1rem 1.2rem', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <div>
                      <p style={{ fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--a1)', marginBottom: '0.25rem', fontWeight: 600 }}>
                        {album.icon} {count} {count === 1 ? 'memory' : 'memories'}
                      </p>
                      <h3 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 600, color: '#fff', lineHeight: 1.15 }}>
                        {album.label}
                      </h3>
                    </div>
                    <span style={{ color: '#fff', opacity: 0.8, transform: 'translateY(-2px)' }}>
                      <Icon name="arrowRight" size={18} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
      <style>{`
        .album-card img, .album-card video { transition: transform .6s var(--ease-smooth); }
        .album-card:hover img, .album-card:hover video { transform: scale(1.06); }
      `}</style>
    </section>
  );
}
