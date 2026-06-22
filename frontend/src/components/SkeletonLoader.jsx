import React from 'react';

function SkeletonCard() {
  return (
    <div style={{
      flexShrink: 0,
      width: 180,
      padding: '1.5rem 1rem 1.2rem',
      background: 'var(--glass-bg)',
      border: '1px solid var(--glass-border)',
      borderRadius: 'var(--r-lg)',
      textAlign: 'center',
      overflow: 'hidden',
    }}>
      {/* Avatar circle */}
      <div className="shimmer" style={{
        width: 88, height: 88, borderRadius: '50%',
        margin: '0 auto 1rem',
        background: 'rgba(255,255,255,0.06)',
      }} />
      {/* Name line */}
      <div className="shimmer" style={{
        height: 14, borderRadius: 7, width: '75%',
        margin: '0 auto 0.5rem',
        background: 'rgba(255,255,255,0.05)',
      }} />
      {/* Tagline lines */}
      <div className="shimmer" style={{
        height: 10, borderRadius: 5, width: '90%',
        margin: '0 auto 0.3rem',
        background: 'rgba(255,255,255,0.04)',
      }} />
      <div className="shimmer" style={{
        height: 10, borderRadius: 5, width: '60%',
        margin: '0 auto 0.8rem',
        background: 'rgba(255,255,255,0.04)',
      }} />
      {/* Roll number */}
      <div className="shimmer" style={{
        height: 8, borderRadius: 4, width: '50%',
        margin: '0 auto',
        background: 'rgba(212,168,83,0.08)',
      }} />
    </div>
  );
}

export function CarouselSkeleton({ count = 8 }) {
  return (
    <div style={{
      display: 'flex',
      gap: '1.2rem',
      overflowX: 'hidden',
      paddingLeft: '6vw',
      paddingRight: '6vw',
      paddingBottom: '2rem',
      paddingTop: '1rem',
    }}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 1rem' }}>
      {/* Header card */}
      <div style={{
        padding: '3rem 2.5rem',
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: 'var(--r-xl)',
        marginBottom: '1.5rem',
        display: 'flex', gap: '2.5rem', flexWrap: 'wrap',
      }}>
        <div className="shimmer" style={{ width: 160, height: 160, borderRadius: '50%', flexShrink: 0, background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem', paddingTop: '1rem' }}>
          <div className="shimmer" style={{ height: 28, borderRadius: 8, width: '55%', background: 'rgba(212,168,83,0.1)' }} />
          <div className="shimmer" style={{ height: 42, borderRadius: 8, width: '70%', background: 'rgba(255,255,255,0.06)' }} />
          <div className="shimmer" style={{ height: 18, borderRadius: 6, width: '85%', background: 'rgba(255,255,255,0.04)' }} />
          <div style={{ display: 'flex', gap: '0.8rem', marginTop: '0.5rem' }}>
            <div className="shimmer" style={{ height: 38, width: 130, borderRadius: 'var(--r-full)', background: 'rgba(212,168,83,0.12)' }} />
            <div className="shimmer" style={{ height: 38, width: 110, borderRadius: 'var(--r-full)', background: 'rgba(255,255,255,0.05)' }} />
          </div>
        </div>
      </div>
      {/* Detail cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '1.2rem' }}>
        {[140, 90, 120, 100].map((h, i) => (
          <div key={i} style={{
            height: h, padding: '1.8rem',
            background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
            borderRadius: 'var(--r-lg)',
          }}>
            <div className="shimmer" style={{ height: 10, width: '30%', borderRadius: 5, marginBottom: '0.8rem', background: 'rgba(212,168,83,0.1)' }} />
            <div className="shimmer" style={{ height: 12, width: '90%', borderRadius: 5, marginBottom: '0.4rem', background: 'rgba(255,255,255,0.05)' }} />
            <div className="shimmer" style={{ height: 12, width: '75%', borderRadius: 5, background: 'rgba(255,255,255,0.04)' }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default SkeletonCard;
