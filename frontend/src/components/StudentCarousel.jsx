import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import StudentCard from './StudentCard';

export default function StudentCarousel({ students }) {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const autoScrollRef = useRef(null);
  const isPausedRef = useRef(false);

  // Auto scroll
  const startAutoScroll = useCallback(() => {
    if (autoScrollRef.current) return;
    autoScrollRef.current = setInterval(() => {
      if (isPausedRef.current || !trackRef.current) return;
      const el = trackRef.current;
      el.scrollLeft += 1.2;
      // Loop back
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 5) {
        el.scrollLeft = 0;
      }
    }, 20);
  }, []);

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRef.current) {
      clearInterval(autoScrollRef.current);
      autoScrollRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (inView) {
      setTimeout(startAutoScroll, 1000);
    }
    return stopAutoScroll;
  }, [inView, startAutoScroll, stopAutoScroll]);

  // Mouse drag
  const onMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
    isPausedRef.current = true;
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  const onMouseUp = () => {
    setIsDragging(false);
    setTimeout(() => { isPausedRef.current = false; }, 1500);
  };

  // Touch drag
  const onTouchStart = (e) => {
    setStartX(e.touches[0].pageX - trackRef.current.offsetLeft);
    setScrollLeft(trackRef.current.scrollLeft);
    isPausedRef.current = true;
  };

  const onTouchMove = (e) => {
    const x = e.touches[0].pageX - trackRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    trackRef.current.scrollLeft = scrollLeft - walk;
  };

  const onTouchEnd = () => {
    setTimeout(() => { isPausedRef.current = false; }, 2000);
  };

  const scrollBy = (dir) => {
    if (!trackRef.current) return;
    isPausedRef.current = true;
    trackRef.current.scrollBy({ left: dir * 400, behavior: 'smooth' });
    setTimeout(() => { isPausedRef.current = false; }, 2500);
  };

  return (
    <section
      id="students"
      ref={sectionRef}
      style={{ padding: 'var(--space-3xl) 0', overflow: 'hidden' }}
    >
      {/* Section header */}
      <div className="page-container" style={{ marginBottom: '2.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}
        >
          <div>
            <p style={{
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--rose)',
              marginBottom: '0.6rem',
            }}>Class of 2026</p>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 4.5vw, 4rem)',
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'baseline',
              gap: '0.5rem',
              flexWrap: 'wrap',
            }}>
              The Unforgettable <em className="gradient-text" style={{ fontStyle: 'italic' }}>38</em>
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '0.7rem', alignItems: 'center' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Drag to explore</p>
            <button
              onClick={() => scrollBy(-1)}
              className="btn btn-ghost"
              style={{ padding: '0.6rem 0.9rem', borderRadius: 'var(--r-md)' }}
              aria-label="Scroll left"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M11 4l-5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button
              onClick={() => scrollBy(1)}
              className="btn btn-ghost"
              style={{ padding: '0.6rem 0.9rem', borderRadius: 'var(--r-md)' }}
              aria-label="Scroll right"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Edge fade overlays */}
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, zIndex: 2, pointerEvents: 'none',
          background: 'linear-gradient(90deg, var(--bg-base), transparent)',
        }} />
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, zIndex: 2, pointerEvents: 'none',
          background: 'linear-gradient(-90deg, var(--bg-base), transparent)',
        }} />

        {/* Scrollable track */}
        <div
          ref={trackRef}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={() => { if (isDragging) onMouseUp(); isPausedRef.current = true; }}
          onMouseEnter={() => { if (!isDragging) isPausedRef.current = true; }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          style={{
            display: 'flex',
            gap: '1.2rem',
            overflowX: 'auto',
            paddingLeft: '6vw',
            paddingRight: '6vw',
            paddingBottom: '2rem',
            paddingTop: '1rem',
            scrollSnapType: 'x mandatory',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
          }}
        >
          <style>{`
            div::-webkit-scrollbar { display: none; }
          `}</style>

          {students.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: Math.min(idx * 0.04, 0.8),
                ease: [0.4, 0, 0.2, 1],
              }}
              style={{ scrollSnapAlign: 'start' }}
            >
              <StudentCard student={student} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Progress dots (simplified) */}
      <div className="page-container" style={{ marginTop: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.4rem', justifyContent: 'center', alignItems: 'center' }}>
          {Array.from({ length: Math.ceil(students.length / 6) }).map((_, i) => (
            <div
              key={i}
              style={{
                height: 3,
                borderRadius: 3,
                background: 'rgba(212,168,83,0.3)',
                width: i === 0 ? 20 : 8,
                transition: 'all 0.3s ease',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
