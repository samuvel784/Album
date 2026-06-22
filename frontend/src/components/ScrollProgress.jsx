import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const unsub = scrollYProgress.onChange(v => setVisible(v > 0.01));
    return unsub;
  }, [scrollYProgress]);

  if (!visible) return null;

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        height: 3,
        scaleX,
        transformOrigin: '0%',
        background: 'linear-gradient(90deg, var(--gold), var(--rose), var(--lavender))',
        zIndex: 9999,
        boxShadow: '0 0 12px rgba(212,168,83,0.6)',
      }}
    />
  );
}
