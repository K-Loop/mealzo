import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import ErrorBoundary from './components/ErrorBoundary';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

function isHomePath(pathname) {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleReturnHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showHome = isHomePath(pathname);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="never">
        <CustomCursor />
        {showHome ? (
          <>
            <Preloader onComplete={handlePreloaderComplete} />
            <ScrollProgress />
            <Home preloaderDone={preloaderDone} />
          </>
        ) : (
          <NotFound onReturnHome={handleReturnHome} />
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}
