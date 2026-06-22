/**
 * MasonryGrid.jsx
 * CSS-column-based masonry layout.
 * - Preserves original aspect ratios of all items
 * - Responsive: 1-2-3 columns
 * - No fixed heights
 * - Smooth entry animations
 */

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function MasonryGrid({ items, renderItem, columns = { sm: 1, md: 2, lg: 3 }, gap = '1.2rem' }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div ref={ref} style={{
      columns: `${columns.lg} 280px`,
      columnGap: gap,
    }}>
      <style>{`
        @media (max-width: 900px) {
          .masonry-grid { columns: ${columns.md} 240px !important; }
        }
        @media (max-width: 580px) {
          .masonry-grid { columns: ${columns.sm} 100% !important; }
        }
      `}</style>

      {items.map((item, i) => (
        <motion.div
          key={item.id || i}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: Math.min(i * 0.07, 0.5), ease: [0.4, 0, 0.2, 1] }}
          style={{
            breakInside: 'avoid',
            marginBottom: gap,
            display: 'block',
          }}
        >
          {renderItem(item, i)}
        </motion.div>
      ))}
    </div>
  );
}
