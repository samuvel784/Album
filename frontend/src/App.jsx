import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import StudentProfile from './pages/StudentProfile';
import Videos from './pages/Videos';
import Images from './pages/Images';
import useProtection from './hooks/useProtection';
import DevToolsGuard from './components/DevToolsGuard';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.4, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -14, transition: { duration: 0.28, ease: [0.4, 0, 1, 1] } },
};

function AnimatedPage({ children }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.div>
  );
}

function NotFound() {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '80vh', gap: '1rem',
      textAlign: 'center', padding: '0 1rem',
    }}>
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <h1 className="font-display gradient-text" style={{ fontSize: 'clamp(5rem, 15vw, 10rem)', lineHeight: 1, fontWeight: 700 }}>
          404
        </h1>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          This memory doesn't exist yet.
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
          The page you're looking for has faded like an old photograph.
        </p>
        <a href="/" className="btn btn-primary">Return to Memories</a>
      </motion.div>
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const { isVisible, devToolsDetected } = useProtection();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const shouldBlur = !isVisible || devToolsDetected;

  return (
    <div className={`grain-overlay ${shouldBlur ? 'protection-blur' : ''}`} style={{ minHeight: '100vh', position: 'relative' }}>
      <DevToolsGuard />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/"            element={<AnimatedPage><Home /></AnimatedPage>} />
          <Route path="/student/:id" element={<AnimatedPage><StudentProfile /></AnimatedPage>} />
          <Route path="/videos"      element={<AnimatedPage><Videos /></AnimatedPage>} />
          <Route path="/images"      element={<AnimatedPage><Images /></AnimatedPage>} />
          <Route path="*"            element={<AnimatedPage><NotFound /></AnimatedPage>} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}