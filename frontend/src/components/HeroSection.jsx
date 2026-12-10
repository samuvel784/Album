import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import HeroCanvas from './HeroCanvas';
import { Icon } from './ui';
import { useAuth } from '../context/AuthContext';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

const STATS = [
  { value: '38', label: 'Dreamers' },
  { value: '3', label: 'Years' },
  { value: '5', label: 'Albums' },
  { value: '∞', label: 'Memories' },
];

export default function HeroSection() {
  const { member } = useAuth();
  const heroRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const opacityVal = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '6rem',
        paddingBottom: '4rem',
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, color-mix(in srgb, var(--a1) 18%, transparent), transparent 60%), radial-gradient(ellipse 60% 50% at 100% 100%, color-mix(in srgb, var(--a2) 14%, transparent), transparent 60%)',
        }}
      />
      <HeroCanvas opacity={0.75} />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(color-mix(in srgb, var(--text-primary) 4%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--text-primary) 4%, transparent) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
        }}
      />

      <div className="page-container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <motion.div style={{ y: yText, opacity: opacityVal }} variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} style={{ marginBottom: '1.4rem' }}>
            <span className="badge badge-gold" style={{ fontSize: '0.72rem', padding: '0.4rem 0.95rem', gap: '0.5rem' }}>
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--a1)',
                  display: 'inline-block',
                  boxShadow: '0 0 10px var(--a1)',
                }}
              />
              2023 – 2026 Batch
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display"
            style={{
              fontSize: 'var(--fs-3xl)',
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              maxWidth: '16ch',
            }}
          >
            Memories That
            <br />
            <em className="gradient-text" style={{ fontStyle: 'italic' }}>
              Stay Forever
            </em>
          </motion.h1>

          <motion.div variants={item} style={{ marginTop: '1.6rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <p
              className="font-accent"
              style={{ fontStyle: 'italic', fontSize: 'clamp(1.05rem, 2.4vw, 1.5rem)', color: 'var(--text-secondary)' }}
            >
              “From strangers to unforgettable stories.”
            </p>
            <p style={{ fontSize: 'var(--fs-base)', color: 'var(--text-muted)', letterSpacing: '0.02em' }}>
              A members-only archive of the days that made us.
            </p>
            {member && (
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-muted)' }}>
                Welcome back,{' '}
                <strong style={{ color: 'var(--a1)', fontWeight: 600 }}>
                  {member.shared ? 'batch' : member.name.split(' ')[0]}
                </strong>
                .
              </p>
            )}
          </motion.div>

          <motion.div
            variants={item}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
              gap: '0.8rem',
              maxWidth: 520,
              marginTop: '2.2rem',
            }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="glass"
                style={{ padding: '0.9rem 0.6rem', textAlign: 'center', borderRadius: 'var(--r-md)' }}
              >
                <div className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', fontWeight: 700, color: 'var(--a1)', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '0.66rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.25rem' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={item} style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap', marginTop: '2rem' }}>
            <motion.a
              href="#students"
              className="btn btn-primary btn-lg"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Browse the archive
              <Icon name="arrowRight" size={17} />
            </motion.a>
            <motion.a
              href="#albums"
              className="btn btn-ghost btn-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Open albums
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.9 }}
        style={{
          position: 'absolute',
          bottom: '1.8rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'var(--text-muted)',
          fontSize: '0.66rem',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          zIndex: 2,
        }}
      >
        <span>Scroll</span>
        <motion.div
          animate={reduce ? {} : { y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 22,
            height: 34,
            border: '1.5px solid color-mix(in srgb, var(--a1) 45%, transparent)',
            borderRadius: 12,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: 6,
          }}
        >
          <motion.div
            animate={reduce ? {} : { y: [0, 9, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 4, height: 4, background: 'var(--a1)', borderRadius: '50%' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
