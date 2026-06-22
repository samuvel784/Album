import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { getLocalStudent } from '../utils/api';
import { getAvatarDataUrl, getGradientColors } from '../utils/avatarGenerator';
import { ProfileSkeleton } from '../components/SkeletonLoader';
import MediaWrapper from '../components/MediaWrapper';
import mediaData from '../data/media.json';

function getPublicAvatar(id) {
  if (id === 1) return '/assets/images/avatars/vijay.svg';
  return `/assets/images/avatars/avatar${String(id).padStart(2,'0')}.svg`;
}

// Media item component for combined images/videos gallery
function MediaItem({ item, type, index, colors, isPlaying, onPlay }) {
  const [c1] = colors;
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  // Pause video when isPlaying becomes false (another video started playing)
  useEffect(() => {
    if (type === 'video' && videoRef.current && !isPlaying && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isPlaying, type]);

  const handleClick = () => {
    if (type !== 'video' || !videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      if (onPlay) onPlay();
    } else {
      videoRef.current.pause();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: isHovered ? 1.03 : 1 }}
      transition={{ duration: 0.25 }}
      style={{ position: 'relative', borderRadius: 'var(--r-md)', overflow: 'hidden', cursor: type === 'video' ? 'pointer' : 'default' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {type === 'image' ? (
        <MediaWrapper type="image">
          <img
            src={item.src}
            alt=""
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              maxWidth: '300px',
              maxHeight: '250px',
              objectFit: 'contain',
              display: 'block',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 'var(--r-sm)',
            }}
          />
        </MediaWrapper>
      ) : (
        <MediaWrapper type="video">
          <video
            ref={videoRef}
            src={item.src}
            playsInline
            loop
            controlsList="nodownload noremoteplayback"
            disablePictureInPicture
            preload="metadata"
            style={{
              width: '100%',
              height: '100%',
              maxWidth: '300px',
              maxHeight: '250px',
              objectFit: 'contain',
              display: 'block',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: 'var(--r-sm)',
            }}
          />
        </MediaWrapper>
      )}
      {/* Video icon overlay - hide when video is playing */}
      {type === 'video' && !isPlaying && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 48,
          height: 48,
          borderRadius: '50%',
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      )}
      {isHovered && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(to top, ${c1}40, transparent)`,
          pointerEvents: 'none',
        }} />
      )}
    </motion.div>
  );
}

function InfoCard({ icon, label, value, delay = 0, accentColor }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  if (!value) return null;
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      style={{
        padding: '1.6rem',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--glass-border)',
        borderLeft: `3px solid ${accentColor || 'var(--gold)'}`,
        borderRadius: 'var(--r-lg)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem' }}>
        <div style={{
          width: 36, height: 36, flexShrink: 0,
          background: `${accentColor || 'rgba(212,168,83,0.1)'}18`,
          border: `1px solid ${accentColor || 'rgba(212,168,83,0.2)'}30`,
          borderRadius: 'var(--r-md)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1rem',
        }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.45rem' }}>{label}</p>
          <p style={{
            fontFamily: label === 'Favourite Quote' ? 'var(--font-accent)' : 'var(--font-body)',
            fontStyle: label === 'Favourite Quote' ? 'italic' : 'normal',
            fontSize: label === 'Favourite Quote' ? '1.02rem' : '0.9rem',
            color: 'var(--text-primary)', lineHeight: 1.72,
          }}>{value}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ParticleRing({ colors }) {
  const [c1, c2] = colors;
  return (
    <div style={{ position: 'absolute', inset: -40, zIndex: 0, pointerEvents: 'none' }}>
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * 360;
        const r = 140;
        const x = Math.cos((angle * Math.PI) / 180) * r;
        const y = Math.sin((angle * Math.PI) / 180) * r;
        return (
          <motion.div key={i}
            style={{
              position: 'absolute',
              left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`,
              width: i % 3 === 0 ? 5 : 3, height: i % 3 === 0 ? 5 : 3,
              borderRadius: '50%', background: i % 2 === 0 ? c1 : c2,
              transform: 'translate(-50%,-50%)',
            }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] }}
            transition={{ duration: 2.5 + i * 0.2, delay: i * 0.15, repeat: Infinity, ease: 'easeInOut' }}
          />
        );
      })}
    </div>
  );
}

export default function StudentProfile() {
  const { id }     = useParams();
  const navigate    = useNavigate();
  const [student, setStudent]       = useState(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [imgError, setImgError]     = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState(null);

  const handleVideoPlay = (videoId) => {
    setPlayingVideoId(videoId);
  };

  useEffect(() => {
    getLocalStudent(id)
      .then(setStudent)
      .catch(() => setError('Student not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <main style={{ paddingTop: 90, paddingBottom: '5rem' }}>
      <div className="page-container" style={{ maxWidth: 900 }}>
        <div style={{ height: 36, width: 80, background: 'rgba(255,255,255,0.06)', borderRadius: 'var(--r-full)', marginBottom: '2.5rem' }} className="shimmer" />
        <ProfileSkeleton />
      </div>
    </main>
  );

  if (error || !student) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', flexDirection: 'column', gap: '1rem', textAlign: 'center', padding: '0 1rem' }}>
      <div style={{ fontSize: '4rem' }}>👤</div>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>Memory Not Found</h2>
      <p style={{ color: 'var(--text-secondary)' }}>{error}</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Back to All Memories</Link>
    </div>
  );

  const [c1, c2]   = getGradientColors(student.id);
  const imageUrl   = student.profileImage && !imgError
    ? student.profileImage
    : !imgError ? getPublicAvatar(student.id)
    : getAvatarDataUrl(student.name, student.id);

  const infoCards  = [
    { icon: '✍️', label: 'Personal Memory', value: student.bio,           delay: 0.05, color: c1 },
    { icon: '💬', label: 'Favourite Quote',  value: student.quote,         delay: 0.1,  color: c2 },
    { icon: '⭐', label: 'Best Moment',      value: student.bestMoment,    delay: 0.15, color: c1 },
    { icon: '💌', label: 'Message to Class', value: student.messageToClass, delay: 0.2, color: c2 },
  ];

  return (
    <main style={{ paddingTop: 90, paddingBottom: '6rem', minHeight: '100vh' }}>
      {/* Aurora BG */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse at 25% 20%, ${c1}0b, transparent 50%),
                     radial-gradient(ellipse at 75% 80%, ${c2}09, transparent 50%)`,
      }} />

      <div className="page-container" style={{ position: 'relative', zIndex: 1, maxWidth: 920 }}>
        {/* Back */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} style={{ marginBottom: '2rem' }}>
          <button onClick={() => navigate(-1)} className="btn btn-ghost" style={{ fontSize: '0.82rem', padding: '0.5rem 1rem' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Back
          </button>
        </motion.div>

        {/* PROFILE HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.34, 1.1, 0.64, 1] }}
          style={{
            padding: '2.5rem',
            background: 'var(--glass-bg)', backdropFilter: 'blur(24px)',
            border: '1px solid var(--glass-border)', borderRadius: 'var(--r-xl)',
            marginBottom: '1.4rem', position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${c1}, ${c2})` }} />
          <div style={{ position: 'absolute', top: -80, left: -80, width: 300, height: 300, borderRadius: '50%', background: `radial-gradient(circle, ${c1}10, transparent 70%)`, pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -60, right: -60, width: 250, height: 250, borderRadius: '50%', background: `radial-gradient(circle, ${c2}0e, transparent 70%)`, pointerEvents: 'none' }} />

          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Avatar with rotating ring */}
            <div style={{ position: 'relative', flexShrink: 0, width: 150, height: 150 }}>
              <ParticleRing colors={[c1, c2]} />
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', inset: -4, borderRadius: '50%', background: `conic-gradient(from 0deg, ${c1}, ${c2}, transparent, ${c1})`, zIndex: 1 }} />
              <div style={{ position: 'absolute', inset: 3, borderRadius: '50%', background: 'var(--bg-elevated)', zIndex: 2 }} />
              <img
                src={imageUrl}
                alt={student.name}
                onError={() => setImgError(true)}
                style={{ position: 'absolute', inset: 6, width: 'calc(100% - 12px)', height: 'calc(100% - 12px)', borderRadius: '50%', objectFit: 'cover', zIndex: 3 }}
              />
              <div style={{ position: 'absolute', bottom: 4, right: 4, zIndex: 4, width: 30, height: 30, borderRadius: '50%', background: `linear-gradient(135deg, ${c1}, ${c2})`, border: '2px solid var(--bg-base)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--bg-base)' }}>{student.id}</div>
            </div>

            {/* Info */}
            <div style={{ flex: 1, minWidth: 200, paddingTop: '0.4rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.7rem' }}>
                <span className="badge badge-gold">{student.dept}</span>
                <span className="badge" style={{ background: 'rgba(126,179,232,0.1)', color: 'var(--sky)', border: '1px solid rgba(126,179,232,0.2)' }}>
                  {student.joinYear}–{student.graduationYear}
                </span>
              </div>

              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>
                {student.name}
              </h1>

              {student.tagline && (
                <p style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', fontSize: '0.97rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  "{student.tagline}"
                </p>
)}

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
                <Link to="/" className="btn btn-ghost" style={{ fontSize: '0.82rem', padding: '0.55rem 1rem' }}>
                  ← All
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* TWO-COLUMN GRID (details) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '1.2rem', marginBottom: '1.4rem' }}>
          {infoCards.map(({ icon, label, value, delay, color }) => (
            <InfoCard key={label} icon={icon} label={label} value={value} delay={delay} accentColor={color} />
          ))}
        </div>

        {/* COMBINED MEDIA GALLERY (Images + Videos) */}
        {mediaData.gallery.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ marginBottom: '1.4rem' }}
          >
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.4rem',
              fontWeight: 600,
              marginBottom: '1rem',
              color: 'var(--text-primary)',
            }}>
              🎥 Memories
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1rem',
            }}>
              {/* Combined media: images and videos together */}
              {mediaData.gallery.map((item, index) => (
                <MediaItem key={`img-${item.id}`} item={item} type="image" index={index} colors={[c1, c2]} />
              ))}
              {mediaData.videos.map((item, index) => (
                <MediaItem 
                  key={`vid-${item.id}`} 
                  item={item} 
                  type="video" 
                  index={index + mediaData.gallery.length} 
                  colors={[c1, c2]}
                  isPlaying={playingVideoId === `vid-${item.id}`}
                  onPlay={() => handleVideoPlay(`vid-${item.id}`)}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* PREV / NEXT */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
          {student.id > 1 && (
            <Link to={`/student/${student.id - 1}`} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'flex-start', maxWidth: 180, fontSize: '0.8rem' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Previous
            </Link>
          )}
          <div style={{ flex: 1 }} />
          {student.id < 38 && (
            <Link to={`/student/${student.id + 1}`} className="btn btn-ghost" style={{ flex: 1, justifyContent: 'flex-end', maxWidth: 180, fontSize: '0.8rem' }}>
              Next
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          )}
        </div>
      </div>

      </main>
  );
}
