import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { students } from '../data/students';
import { getAvatarDataUrl, getGradientColors } from '../utils/avatarGenerator';
import SecureImage from '../components/SecureImage';
import SecureVideo from '../components/SecureVideo';
import { useFavorites } from '../context/FavoritesContext';
import { Icon, EmptyState } from '../components/ui';
import mediaData from '../data/media.json';
import { getPublicAvatar } from '../utils/avatar';
import { downloadShareCard } from '../utils/shareCard';
import { usePageMeta } from '../utils/usePageMeta';

function InfoCard({ icon, label, value, delay = 0, color }) {
  if (!value) return null;
  const isQuote = label === 'Favourite quote';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
      className="card"
      style={{ padding: '1.5rem', borderLeft: `3px solid ${color}`, borderRadius: 'var(--r-lg)' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
        <div
          style={{
            width: 36,
            height: 36,
            flexShrink: 0,
            borderRadius: 'var(--r-sm)',
            display: 'grid',
            placeItems: 'center',
            fontSize: '1rem',
            background: `${color}18`,
            border: `1px solid ${color}30`,
          }}
        >
          {icon}
        </div>
        <div style={{ flex: 1 }}>
          <p className="eyebrow" style={{ color: 'var(--text-muted)', marginBottom: '0.4rem', fontSize: '0.66rem' }}>
            {label}
          </p>
          <p
            style={{
              fontFamily: isQuote ? 'var(--font-accent)' : 'var(--font-body)',
              fontStyle: isQuote ? 'italic' : 'normal',
              fontSize: isQuote ? '1.02rem' : '0.9rem',
              lineHeight: 1.72,
            }}
          >
            {value}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function StudentProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggle } = useFavorites();
  const [imgError, setImgError] = useState(false);
  const [cardBusy, setCardBusy] = useState(false);

  const student = students.find((s) => s.id === Number(id));

  usePageMeta({
    title: student ? student.name : 'Memory not found',
    description: student?.tagline || 'A member of the 2023–2026 batch.',
    type: 'profile',
  });
  const ordered = [...students].sort((a, b) => a.id - b.id);
  const pos = ordered.findIndex((s) => s.id === Number(id));
  const prev = pos > 0 ? ordered[pos - 1] : null;
  const next = pos >= 0 && pos < ordered.length - 1 ? ordered[pos + 1] : null;

  if (!student) {
    return (
      <main style={{ paddingTop: 100, minHeight: '100vh' }}>
        <div className="page-container">
          <EmptyState
            icon="👤"
            title="Memory not found"
            description="This profile may have moved or never existed."
            action={<Link to="/students" className="btn btn-primary">Back to all students</Link>}
          />
        </div>
      </main>
    );
  }

  const [c1, c2] = getGradientColors(student.id);
  const imageUrl =
    student.profileImage && !imgError
      ? student.profileImage
      : !imgError
        ? getPublicAvatar(student.id)
        : getAvatarDataUrl(student.name, student.id);

  const fav = isFavorite(student.id);

  const infoCards = [
    { icon: '✍️', label: 'Personal memory', value: student.bio, delay: 0.02, color: c1 },
    { icon: '💬', label: 'Favourite quote', value: student.quote, delay: 0.06, color: c2 },
    { icon: '⭐', label: 'Best moment', value: student.bestMoment, delay: 0.1, color: c1 },
    { icon: '💌', label: 'Message to class', value: student.messageToClass, delay: 0.14, color: c2 },
  ];

  const onFav = async () => {
    const added = await toggle(student.id);
    toast.success(added ? `Saved ${student.name.split(' ')[0]} to your memory book` : 'Removed from memory book');
  };

  const onShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${student.name} · Memories Stay Forever`, url });
      } else {
        await navigator.clipboard.writeText(url);
        toast.success('Profile link copied');
      }
    } catch {
      /* user cancelled */
    }
  };

  const onCard = async () => {
    try {
      setCardBusy(true);
      await downloadShareCard(student);
      toast.success('Share card downloaded');
    } catch {
      toast.error('Could not create the share card');
    } finally {
      setCardBusy(false);
    }
  };

  return (
    <main style={{ paddingTop: 90, paddingBottom: '6rem', minHeight: '100vh' }}>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          background: `radial-gradient(ellipse 40% 40% at 20% 15%, ${c1}12, transparent 60%), radial-gradient(ellipse 40% 40% at 80% 80%, ${c2}12, transparent 60%)`,
        }}
      />

      <div className="page-container" style={{ position: 'relative', zIndex: 1, maxWidth: 960 }}>
        <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} style={{ marginBottom: '1.4rem' }}>
          <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm">
            <Icon name="arrowLeft" size={15} /> Back
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="card"
          style={{ padding: 'clamp(1.4rem, 4vw, 2.4rem)', marginBottom: '1.2rem', position: 'relative', overflow: 'hidden' }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${c1}, ${c2})` }} />

          <div style={{ display: 'flex', gap: 'clamp(1.2rem, 4vw, 2.4rem)', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flexShrink: 0, width: 132, height: 132 }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', inset: -3, borderRadius: '50%', background: `conic-gradient(from 0deg, ${c1}, ${c2}, transparent, ${c1})` }}
              />
              <div style={{ position: 'absolute', inset: 3, borderRadius: '50%', background: 'var(--bg-elevated)' }} />
              <img
                src={imageUrl}
                alt={student.name}
                onError={() => setImgError(true)}
                style={{ position: 'absolute', inset: 7, width: 'calc(100% - 14px)', height: 'calc(100% - 14px)', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 2,
                  right: 2,
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: `linear-gradient(135deg, ${c1}, ${c2})`,
                  border: '2px solid var(--bg-base)',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: '#0a0a14',
                }}
              >
                {student.id}
              </div>
            </div>

            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                <span className="badge badge-gold">{student.dept}</span>
                <span className="badge badge-sky">{student.joinYear}–{student.graduationYear}</span>
                {student.rollNumber && <span className="badge" style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>{student.rollNumber}</span>}
              </div>

              <h1 className="font-display" style={{ fontSize: 'clamp(1.8rem, 4.5vw, 2.9rem)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: '0.4rem' }}>
                {student.name}
              </h1>

              {student.tagline && (
                <p className="font-accent" style={{ fontStyle: 'italic', fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  “{student.tagline}”
                </p>
              )}

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <button onClick={onFav} className={fav ? 'btn btn-soft btn-sm' : 'btn btn-ghost btn-sm'} aria-pressed={fav}>
                  <Icon name="heart" size={15} fill={fav ? 'currentColor' : 'none'} />
                  {fav ? 'Saved' : 'Save'}
                </button>
                <button onClick={onShare} className="btn btn-ghost btn-sm">
                  <Icon name="arrowRight" size={15} /> Share
                </button>
                <button onClick={onCard} className="btn btn-ghost btn-sm" disabled={cardBusy}>
                  <Icon name="image" size={15} /> {cardBusy ? 'Creating…' : 'Save card'}
                </button>
                <Link to="/students" className="btn btn-ghost btn-sm">All students</Link>
              </div>
            </div>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '1.4rem' }}>
          {infoCards.map((c) => (
            <InfoCard key={c.label} {...c} />
          ))}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h2 className="font-display" style={{ fontSize: '1.6rem', fontWeight: 600 }}>
              🎞️ Shared memories
            </h2>
            <Link to="/gallery" className="btn btn-ghost btn-sm">Open gallery <Icon name="arrowRight" size={14} /></Link>
          </div>

          <div className="masonry-grid" style={{ marginBottom: mediaData.videos.length ? '1.5rem' : 0 }}>
            {mediaData.gallery.map((item) => (
              <SecureImage key={item.id} src={item.src} alt={item.alt || item.title || ''} width={item.width} height={item.height} />
            ))}
          </div>
          {mediaData.videos.length > 0 && (
            <div className="video-grid">
              {mediaData.videos.map((item) => (
                <SecureVideo key={item.id} src={item.src} poster={item.poster} />
              ))}
            </div>
          )}
        </motion.section>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '2rem' }}>
          {prev ? (
            <Link to={`/student/${prev.id}`} className="btn btn-ghost btn-sm">
              <Icon name="arrowLeft" size={15} /> {prev.name.split(' ')[0]}
            </Link>
          ) : <span />}
          {next ? (
            <Link to={`/student/${next.id}`} className="btn btn-ghost btn-sm">
              {next.name.split(' ')[0]} <Icon name="arrowRight" size={15} />
            </Link>
          ) : <span />}
        </div>
      </div>
    </main>
  );
}
