import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import StudentCard from './StudentCard';
import { SectionHeading, Icon } from './ui';

export default function StudentCarousel({ students }) {
  const trackRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-120px' });
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  const onDown = (e) => {
    setIsDragging(true);
    startX.current = e.pageX;
    scrollStart.current = trackRef.current?.scrollLeft || 0;
  };
  const onMove = (e) => {
    if (!isDragging || !trackRef.current) return;
    trackRef.current.scrollLeft = scrollStart.current - (e.pageX - startX.current) * 1.3;
  };
  const endDrag = () => setIsDragging(false);

  const scrollBy = (dir) => {
    trackRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} id="students" className="section" style={{ overflow: 'hidden', paddingBottom: '2rem' }}>
      <div className="page-container">
        <SectionHeading
          eyebrow="Class of 2026"
          title="The unforgettable"
          accent={`${students.length}`}
          description="Drag, scroll or search to meet every face in the batch."
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Link to="/students" className="btn btn-ghost btn-sm">
              View all <Icon name="arrowRight" size={14} />
            </Link>
            <button onClick={() => scrollBy(-1)} className="btn btn-ghost btn-icon" aria-label="Scroll left">
              <Icon name="arrowLeft" size={17} />
            </button>
            <button onClick={() => scrollBy(1)} className="btn btn-ghost btn-icon" aria-label="Scroll right">
              <Icon name="arrowRight" size={17} />
            </button>
          </div>
        </SectionHeading>
      </div>

      <div style={{ position: 'relative' }}>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 80, zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(90deg, var(--bg-base), transparent)' }}
        />
        <div
          aria-hidden="true"
          style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 80, zIndex: 2, pointerEvents: 'none', background: 'linear-gradient(-90deg, var(--bg-base), transparent)' }}
        />

        <div
          ref={trackRef}
          onMouseDown={onDown}
          onMouseMove={onMove}
          onMouseUp={endDrag}
          onMouseLeave={() => isDragging && endDrag()}
          onTouchStart={(e) => {
            startX.current = e.touches[0].pageX;
            scrollStart.current = trackRef.current?.scrollLeft || 0;
          }}
          onTouchMove={(e) => {
            if (!trackRef.current) return;
            trackRef.current.scrollLeft = scrollStart.current - (e.touches[0].pageX - startX.current) * 1.3;
          }}
          className="no-scrollbar"
          style={{
            display: 'flex',
            gap: '1rem',
            overflowX: 'auto',
            padding: '0.5rem clamp(1rem, 4vw, 2.5rem) 1.5rem',
            scrollSnapType: 'x mandatory',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
          }}
        >
          {students.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.03, 0.5) }}
              style={{ scrollSnapAlign: 'start' }}
            >
              <StudentCard student={student} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
