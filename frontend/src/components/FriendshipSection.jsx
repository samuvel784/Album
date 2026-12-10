import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const quotes = [
  {
    text: "Friendship isn't about who you've known the longest. It's about who walked into your life and said — I'm here, and meant it.",
    attr: '— The 2023–2026 Chapter',
    accent: 'var(--gold)',
  },
  {
    text: "Some people don't realize what they have until it's gone. We knew. Every single day, we knew.",
    attr: '— A Message to Every Batchmate',
    accent: 'var(--rose)',
  },
  {
    text: "We didn't just share a classroom. We shared deadlines, dreams, fears, inside jokes, midnight chai, and three years of becoming who we are.",
    attr: '— Class of 2026',
    accent: 'var(--sky)',
  },
  {
    text: "The best thing about this batch? Nobody had to ask for help. Everyone just showed up.",
    attr: '— Unnamed, Unforgotten',
    accent: 'var(--lavender)',
  },
];

function QuoteCard({ quote, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
      style={{
        padding: '2.5rem',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--glass-border)',
        borderRadius: 'var(--r-lg)',
        borderLeft: `3px solid ${quote.accent}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Accent glow */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        background: `radial-gradient(ellipse at 0% 0%, ${quote.accent}08, transparent 60%)`,
        pointerEvents: 'none',
      }} />

      {/* Quote mark */}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '5rem',
        lineHeight: 0.8,
        color: quote.accent,
        opacity: 0.25,
        marginBottom: '0.5rem',
        userSelect: 'none',
      }}>"</div>

      <p style={{
        fontFamily: 'var(--font-accent)',
        fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
        lineHeight: 1.75,
        color: 'var(--text-primary)',
        fontStyle: 'italic',
        marginBottom: '1.2rem',
      }}>
        {quote.text}
      </p>

      <span style={{
        fontSize: '0.78rem',
        fontWeight: 500,
        letterSpacing: '0.08em',
        color: quote.accent,
        textTransform: 'uppercase',
      }}>
        {quote.attr}
      </span>
    </motion.div>
  );
}

function TimelineItem({ year, text, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.4, 0, 0.2, 1] }}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1.5rem',
      }}
    >
      <div style={{
        flexShrink: 0,
        width: 56, height: 56,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, color-mix(in srgb, var(--a1) 18%, transparent), color-mix(in srgb, var(--a2) 12%, transparent))',
        border: '1px solid color-mix(in srgb, var(--a1) 32%, transparent)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        fontSize: '0.85rem',
        fontWeight: 600,
        color: 'var(--gold)',
      }}>{year}</div>
      <div style={{ paddingTop: '0.8rem' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>{text}</p>
      </div>
    </motion.div>
  );
}

export default function FriendshipSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' });

  return (
    <section
      id="friendship"
      style={{
        padding: 'var(--space-3xl) 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient blob */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 800, height: 600,
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(212,168,83,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="page-container">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <p style={{
            fontSize: '0.78rem',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--gold)',
            marginBottom: '0.8rem',
          }}>Three Years of</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            Bonds That
            <br />
            <em className="gradient-text" style={{ fontStyle: 'italic' }}>Define Us</em>
          </h2>
          <p style={{
            fontFamily: 'var(--font-accent)',
            fontStyle: 'italic',
            color: 'var(--text-secondary)',
            fontSize: '1.1rem',
            marginTop: '1rem',
            maxWidth: '50ch',
            margin: '1rem auto 0',
          }}>
            From the first nervous hello to the last tearful farewell — every moment between was a memory being made.
          </p>
        </motion.div>

        {/* Quote Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem',
          marginBottom: '5rem',
        }}>
          {quotes.map((q, i) => <QuoteCard key={i} quote={q} index={i} />)}
        </div>

        {/* Timeline */}
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
              textAlign: 'center',
              marginBottom: '2.5rem',
              color: 'var(--text-secondary)',
            }}
          >
            Our Chapter by Chapter
          </motion.h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
            {/* Vertical line */}
            <div style={{
              position: 'absolute',
              left: 28, top: 0, bottom: 0,
              width: 1,
              background: 'linear-gradient(180deg, transparent, rgba(212,168,83,0.3), rgba(232,143,160,0.3), transparent)',
            }} />

            {[
              { year: '2023', text: 'Forty strangers walked into the same classroom with the same nervous smile. None of us knew we were about to find our people.' },
              { year: '2024', text: 'Projects, problems, friendships forged in the fire of deadlines. We stopped being classmates and started being a team.' },
              { year: '2025', text: 'The middle chapter — when the real conversations happened. Late nights, honest fears, inside jokes that will last forever.' },
              { year: '2026', text: 'Graduation approaches. Three years compressed into moments we\'ll carry like anchors through everything that comes next.' },
            ].map((item, i) => (
              <TimelineItem key={i} {...item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
