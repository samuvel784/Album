import React, { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate, Link } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { usePageMeta } from './utils/usePageMeta';

const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Students = lazy(() => import('./pages/Students'));
const Favorites = lazy(() => import('./pages/Favorites'));
const StudentProfile = lazy(() => import('./pages/StudentProfile'));
const Settings = lazy(() => import('./pages/Settings'));
const PrintYearbook = lazy(() => import('./pages/PrintYearbook'));

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.24, ease: [0.4, 0, 1, 1] } },
};

function AnimatedPage({ children }) {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.div>
  );
}

function PageFallback() {
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '70vh' }}>
      <div className="spinner" />
    </div>
  );
}

function NotFound() {
  usePageMeta({ title: 'Not found', description: 'This memory doesn’t exist yet.' });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', gap: '1rem', textAlign: 'center', padding: '0 1rem' }}>
      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="font-display gradient-text"
        style={{ fontSize: 'clamp(5rem, 15vw, 10rem)', lineHeight: 1, fontWeight: 700 }}
      >
        404
      </motion.h1>
      <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>This memory doesn’t exist yet.</p>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '40ch' }}>
        The page you’re looking for has faded like an old photograph.
      </p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
        Return to memories
      </Link>
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error('App error:', error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', padding: '2rem', textAlign: 'center' }}>
          <div>
            <h1 className="font-display" style={{ fontSize: '2rem', marginBottom: '0.6rem' }}>Something faded out</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>An unexpected error occurred. Reloading usually fixes it.</p>
            <button className="btn btn-primary" onClick={() => window.location.reload()}>Reload</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <PageFallback />;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function AppContent() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const isLogin = location.pathname === '/login';

  return (
    <div className="grain-overlay" style={{ minHeight: '100vh', position: 'relative' }}>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div className="aurora-bg" aria-hidden="true" />
      {isAuthenticated && !isLogin && <Navbar />}
      {isAuthenticated && <CommandPalette />}

      <div id="main-content" tabIndex={-1} style={{ position: 'relative', zIndex: 1 }}>
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/login" element={<Suspense fallback={<PageFallback />}><AnimatedPage><Login /></AnimatedPage></Suspense>} />
            <Route path="/" element={<ProtectedRoute><AnimatedPage><Home /></AnimatedPage></ProtectedRoute>} />
            <Route path="/students" element={<ProtectedRoute><AnimatedPage><Students /></AnimatedPage></ProtectedRoute>} />
            <Route path="/gallery" element={<ProtectedRoute><AnimatedPage><Gallery /></AnimatedPage></ProtectedRoute>} />
            <Route path="/favorites" element={<ProtectedRoute><AnimatedPage><Favorites /></AnimatedPage></ProtectedRoute>} />
            <Route path="/student/:id" element={<ProtectedRoute><AnimatedPage><StudentProfile /></AnimatedPage></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><AnimatedPage><Settings /></AnimatedPage></ProtectedRoute>} />
            <Route path="/print" element={<ProtectedRoute><AnimatedPage><PrintYearbook /></AnimatedPage></ProtectedRoute>} />
            <Route path="/images" element={<Navigate to="/gallery" replace />} />
            <Route path="/videos" element={<Navigate to="/gallery" replace />} />
            <Route path="*" element={<AnimatedPage><NotFound /></AnimatedPage>} />
          </Routes>
        </AnimatePresence>

        {isAuthenticated && !isLogin && <Footer />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <AuthProvider>
            <FavoritesProvider>
              <Suspense fallback={<PageFallback />}>
                <AppContent />
              </Suspense>
            </FavoritesProvider>
          </AuthProvider>
        </ThemeProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
