import React, { useState, memo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { getAvatarDataUrl, getGradientColors } from '../utils/avatarGenerator';
import { getPublicAvatar } from '../utils/avatar';
import { useFavorites } from '../context/FavoritesContext';
import { Icon } from './ui';

const StudentCard = memo(function StudentCard({ student, fluid = false }) {
  const [imgError, setImgError] = useState(false);
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(student.id);

  const imageUrl = student.profileImage && !imgError
    ? student.profileImage
    : !imgError
      ? getPublicAvatar(student.id)
      : getAvatarDataUrl(student.name, student.id);

  const [c1, c2] = getGradientColors(student.id);

  const onFav = useCallback(
    async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const added = await toggle(student.id);
      toast.success(added ? `Added ${student.name.split(' ')[0]} to your memory book` : 'Removed from memory book');
    },
    [student, toggle]
  );

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      style={{ flexShrink: 0, width: fluid ? '100%' : 184 }}
    >
      <Link to={`/student/${student.id}`} style={{ display: 'block' }}>
        <div
          className="card"
          style={{
            padding: '1.4rem 1rem 1.2rem',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 'var(--r-lg)',
            height: '100%',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(circle at 50% 0%, ${c1}18, transparent 65%)`,
              pointerEvents: 'none',
            }}
          />

          <button
            onClick={onFav}
            aria-label={fav ? 'Remove from memory book' : 'Add to memory book'}
            aria-pressed={fav}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              zIndex: 3,
              width: 30,
              height: 30,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              background: fav ? 'color-mix(in srgb, var(--a2) 22%, transparent)' : 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              color: fav ? 'var(--a2)' : 'var(--text-muted)',
              transition: 'all 0.2s ease',
            }}
          >
            <Icon name="heart" size={15} fill={fav ? 'currentColor' : 'none'} />
          </button>

          <div style={{ position: 'relative', width: 84, height: 84, margin: '0 auto 0.9rem' }}>
            <div
              style={{
                position: 'absolute',
                inset: -3,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${c1}, ${c2})`,
                opacity: 0.6,
              }}
            />
            <img
              src={imageUrl}
              alt={student.name}
              loading="lazy"
              onError={() => setImgError(true)}
              style={{
                position: 'absolute',
                inset: 2,
                width: 'calc(100% - 4px)',
                height: 'calc(100% - 4px)',
                borderRadius: '50%',
                objectFit: 'cover',
                zIndex: 1,
                border: '2px solid var(--bg-base)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -2,
                right: -2,
                zIndex: 2,
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${c1}, ${c2})`,
                border: '2px solid var(--bg-base)',
                display: 'grid',
                placeItems: 'center',
                fontSize: '0.58rem',
                fontWeight: 700,
                color: '#0a0a14',
              }}
            >
              {student.id}
            </div>
          </div>

          <h3
            className="font-display"
            style={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.25, marginBottom: '0.3rem' }}
          >
            {student.name}
          </h3>

          {student.tagline && (
            <p
              style={{
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                lineHeight: 1.4,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {student.tagline}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
});

export default StudentCard;
