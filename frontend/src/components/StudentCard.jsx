import React, { useState, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getAvatarDataUrl, getGradientColors } from '../utils/avatarGenerator';

function getPublicAvatar(id) {
  if (id === 1) return '/assets/images/avatars/vijay.svg';
  const num = String(id).padStart(2, '0');
  return `/assets/images/avatars/avatar${num}.svg`;
}

const StudentCard = memo(function StudentCard({ student }) {
  const [imgError, setImgError] = useState(false);

  // Priority: uploaded image > public SVG avatar > generated data-URI fallback
  const imageUrl = student.profileImage && !imgError
    ? student.profileImage
    : !imgError
      ? getPublicAvatar(student.id)
      : getAvatarDataUrl(student.name, student.id);

  const [c1, c2] = getGradientColors(student.id);

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      style={{ flexShrink: 0, width: 180 }}
    >
      <Link to={`/student/${student.id}`} style={{ display: 'block', textDecoration: 'none' }}>
        <div
          className="student-card-inner"
          style={{
            padding: '1.5rem 1rem 1.2rem',
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--glass-border)',
            borderRadius: 'var(--r-lg)',
            textAlign: 'center',
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
          }}
        >
          {/* Hover glow layer */}
          <div className="card-glow" style={{
            position: 'absolute', inset: -2,
            background: `linear-gradient(135deg, ${c1}40, ${c2}30)`,
            borderRadius: 'var(--r-lg)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
          }} />

          {/* Avatar */}
          <div style={{ position: 'relative', width: 88, height: 88, margin: '0 auto 1rem' }}>
            {/* Gradient ring */}
            <div style={{
              position: 'absolute', inset: -3, borderRadius: '50%',
              background: `linear-gradient(135deg, ${c1}, ${c2})`,
              opacity: 0.55,
            }} />
            <img
              src={imageUrl}
              alt={student.name}
              loading="lazy"
              onError={() => setImgError(true)}
              style={{
                position: 'absolute', inset: 2,
                width: 'calc(100% - 4px)', height: 'calc(100% - 4px)',
                borderRadius: '50%',
                objectFit: 'cover',
                zIndex: 1,
                border: '2px solid var(--bg-base)',
              }}
            />
            {/* Number badge */}
            <div style={{
              position: 'absolute', bottom: -2, right: -2, zIndex: 2,
              width: 22, height: 22, borderRadius: '50%',
              background: `linear-gradient(135deg, ${c1}, ${c2})`,
              border: '2px solid var(--bg-base)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.6rem', fontWeight: 700, color: 'var(--bg-base)',
            }}>{student.id}</div>
          </div>

          {/* Name */}
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.95rem', fontWeight: 600,
            color: 'var(--text-primary)', lineHeight: 1.3,
            marginBottom: '0.35rem', letterSpacing: '-0.01em',
          }}>{student.name}</h3>

          {/* Tagline */}
          {student.tagline && (
            <p style={{
              fontSize: '0.7rem', color: 'var(--text-muted)',
              lineHeight: 1.4, letterSpacing: '0.01em',
              display: '-webkit-box', WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}>{student.tagline}</p>
          )}

        </div>
      </Link>

      <style>{`
        .student-card-inner:hover {
          border-color: rgba(212,168,83,0.38) !important;
          box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(212,168,83,0.12) !important;
        }
        .student-card-inner:hover .card-glow { opacity: 1 !important; }
      `}</style>
    </motion.div>
  );
});

export default StudentCard;
