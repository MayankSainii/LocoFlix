import { useEffect, useState } from 'react';
import Loader from './components/Loader.jsx';
import LegacyBridge from './components/LegacyBridge.jsx';
import AuthModals from './components/AuthModals.jsx';
import DemoVideoModal from './components/DemoVideoModal.jsx';
import HomePage from './pages/HomePage.jsx';
import StreamingPage from './pages/StreamingPage.jsx';
import { preloadMovieImages } from './services/movieService.js';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    preloadMovieImages();
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    document.body.classList.add('loader-page');
    return () => {
      document.body.classList.remove('loader-page');
    };
  }, [isLoading]);

  if (isLoading) return <Loader onComplete={() => setIsLoading(false)} />;

  return (
    <>
      <HomePage />
      <StreamingPage />
      <AuthModals />
      <DemoVideoModal />
      <LegacyBridge />
    </>
  );
}
