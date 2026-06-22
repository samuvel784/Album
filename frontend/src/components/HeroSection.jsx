import React, { useEffect, useRef, useMemo, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function VantaBirdsBackground({ containerRef }) {
  const vantaRef = useRef(null);

  useEffect(() => {
    const tryInit = () => {
      if (
        typeof window !== 'undefined' &&
        window.VANTA &&
        window.VANTA.BIRDS &&
        window.THREE &&
        containerRef.current
      ) {
        if (vantaRef.current) vantaRef.current.destroy();
        vantaRef.current = window.VANTA.BIRDS({
          el: containerRef.current,
          THREE: window.THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 0.75,
          color1: 0xd4a853,
          color2: 0xe88fa0,
          colorMode: 'lerpGradient',
          birdSize: 1.2,
          wingSpan: 32.0,
          speedLimit: 4.0,
          separation: 80.0,
          alignment: 20.0,
          cohesion: 75.0,
          quantity: 5.0,
          backgroundAlpha: 0.0,
        });
        return true;
      }
      return false;
    };

    if (!tryInit()) {
      let tries = 0;
      const interval = setInterval(() => {
        tries++;
        if (tries > 60 || tryInit()) clearInterval(interval);
      }, 100);
      return () => clearInterval(interval);
    }

    return () => {
      if (vantaRef.current) { vantaRef.current.destroy(); vantaRef.current = null; }
    };
  }, [containerRef]);

  return null;
}

function StarField() {
  const stars = useMemo(() => {
    let s = 42;
    const rng = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    return Array.from({ length: 80 }, (_, i) => ({
      id: i, x: rng() * 100, y: rng() * 100,
      size: rng() * 2 + 0.5, delay: rng() * 6,
      duration: rng() * 4 + 3, opacity: rng() * 0.6 + 0.15,
    }));
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {stars.map(s => (
        <motion.div key={s.id}
          style={{
            position: 'absolute', left: `${s.x}%`, top: `${s.y}%`,
            width: s.size, height: s.size, borderRadius: '50%',
            background: s.id % 5 === 0 ? 'var(--gold)' : s.id % 7 === 0 ? 'var(--rose)' : '#fff',
          }}
          animate={{ opacity: [s.opacity * 0.3, s.opacity, s.opacity * 0.3], scale: [1, 1.5, 1] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

function FloatingOrbs() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 1 }}>
      {[
        { w: 500, h: 500, top: '-15%', left: '-8%',   c: 'rgba(212,168,83,0.07)' },
        { w: 400, h: 400, top: '45%',  right: '-12%', c: 'rgba(232,143,160,0.06)' },
        { w: 300, h: 300, bottom: '-8%', left: '32%', c: 'rgba(126,179,232,0.05)' },
        { w: 240, h: 240, top: '18%',  right: '8%',   c: 'rgba(176,159,232,0.07)' },
      ].map((orb, i) => (
        <motion.div key={i}
          style={{
            position: 'absolute', width: orb.w, height: orb.h, borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.c}, transparent 70%)`,
            top: orb.top, left: orb.left, right: orb.right, bottom: orb.bottom,
          }}
          animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.85, 0.5] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
        />
      ))}
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.4 } },
};
const itemVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] } },
};

export default function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const yText     = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacityVal = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        position: 'relative', minHeight: '100vh', display: 'flex',
        alignItems: 'center', overflow: 'hidden',
        background: 'linear-gradient(160deg, #070714 0%, #0d0824 40%, #130d26 70%, #070714 100%)',
      }}
    >
      <VantaBirdsBackground containerRef={heroRef} />
      <StarField />
      <FloatingOrbs />

      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.012) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.012) 1px,transparent 1px)`,
        backgroundSize: '70px 70px',
      }} />

      <div className="page-container" style={{ position: 'relative', zIndex: 10, width: '100%' }}>
        <motion.div
          style={{ y: yText, opacity: opacityVal }}
          variants={containerVariants} initial="hidden" animate="visible"
          className="hero-content"
        >
          <motion.div variants={itemVariants} style={{ marginBottom: '1.5rem' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.4rem 1rem',
              background: 'rgba(212,168,83,0.1)', border: '1px solid rgba(212,168,83,0.28)',
              borderRadius: '9999px', fontSize: '0.78rem', fontWeight: 500,
              letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold)',
            }}>
              <motion.span
                animate={{ scale: [1, 1.6, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--gold)', display: 'inline-block' }}
              />
              2023 – 2026 Batch
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 8vw, 7.5rem)',
            fontWeight: 600, lineHeight: 1.05,
            letterSpacing: '-0.025em', marginBottom: '0.3rem', maxWidth: '14ch',
          }}>
            Memories That<br />
            <em style={{
              fontStyle: 'italic',
              background: 'linear-gradient(135deg, var(--gold) 0%, var(--rose) 55%, var(--lavender) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>Stay Forever</em>
          </motion.h1>

          <motion.div variants={itemVariants} style={{ marginTop: '1.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p style={{ fontFamily: 'var(--font-accent)', fontStyle: 'italic', fontSize: 'clamp(1rem, 2.5vw, 1.45rem)', color: 'var(--text-secondary)' }}>
              "From strangers to unforgettable stories"
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(0.88rem, 1.8vw, 1.05rem)', color: 'var(--text-muted)', letterSpacing: '0.03em' }}>
              Not just classmates — memories carved into time.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap', marginTop: '2.5rem', marginBottom: '2.5rem' }}>
            {[{ value: '38', label: 'Dreamers' }, { value: '3', label: 'Years' }, { value: '∞', label: 'Memories' }].map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--gold)', lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.3rem' }}>{label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <motion.a href="#students" className="btn btn-primary" style={{ fontSize: '0.92rem', padding: '0.85rem 2rem' }}
              whileHover={{ scale: 1.04, boxShadow: '0 10px 40px rgba(212,168,83,0.45)' }} whileTap={{ scale: 0.97 }}>
              Browse Memories
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </motion.a>
            <motion.a href="#friendship" className="btn btn-ghost" style={{ fontSize: '0.92rem', padding: '0.85rem 2rem' }}
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              Our Story
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }}
        style={{
          position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
          color: 'var(--text-muted)', fontSize: '0.68rem', letterSpacing: '0.12em',
          textTransform: 'uppercase', zIndex: 10,
        }}
      >
        <span>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 24, height: 38, border: '1.5px solid rgba(212,168,83,0.4)', borderRadius: 12, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 6 }}>
          <motion.div animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 4, height: 4, background: 'var(--gold)', borderRadius: '50%' }} />
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          .hero-content { text-align: center; display: flex; flex-direction: column; align-items: center; }
        }
      `}</style>
    </section>
  );
}
