import { useEffect } from 'react';
import { useApp } from '../hooks/useApp.js';

export default function LegacyBridge() {
  const { addMovie, removeMovie, setTheme } = useApp();

  useEffect(() => {
    let cancelled = false;
    const imageFallback = (event) => {
      const image = event.target;
      if (image?.tagName !== 'IMG' || image.dataset.fallbackTried) return;
      image.dataset.fallbackTried = '1';
      image.src = image.alt === 'Brahmastra'
        ? 'https://placehold.co/300x450/1a1a1a/ffffff?text=Brahmastra'
        : 'https://placehold.co/300x450/1a1a1a/ffffff?text=Image+Unavailable';
    };
    document.addEventListener('error', imageFallback, true);

    if (window.__locoflixPortalLoaded) {
      document.removeEventListener('error', imageFallback, true);
      return undefined;
    }

    const script = document.createElement('script');
    script.src = import.meta.env.BASE_URL + 'portal.js';
    script.async = true;

    script.onload = () => {
      if (cancelled) return;

      window.__locoflixPortalLoaded = true;

      // portal.js was written for a normal HTML page. Dispatching this event
      // after React has mounted the original page lets its existing setup run.
      document.dispatchEvent(new Event('DOMContentLoaded'));

      // Keep the original login, signup, search, premium and slider functions.
      // React takes ownership only of the My List data and its persistence.
      window.addToMyList = (title) => {
        if (window.localStorage.getItem('locoflixLoggedIn') !== 'true') {
          window.openLogin?.();
          return;
        }
        const added = addMovie(title);
        window.alert(added
          ? `${title} has been added to My List.`
          : `${title} is already in your My List.`);
      };

      window.removeFromMyList = (title) => removeMovie(title);

      const themeButton = document.getElementById('themeToggle');
      const syncTheme = () => {
        setTheme(window.localStorage.getItem('locoflixTheme') === 'light' ? 'light' : 'dark');
      };
      themeButton?.addEventListener('click', syncTheme);
      syncTheme();

      // React's event handlers are not copied by cloneNode(). The old search
      // feature clones movie cards, so this delegated listener keeps those
      // cloned Watch / Add buttons working exactly like the originals.
      const searchResults = document.getElementById('searchResults');
      searchResults?.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        const card = button?.closest('.movie-card, .preview-card');
        if (!button || !card) return;
        if (card.classList.contains('preview-card')) {
          window.watchMovie?.();
          return;
        }
        const title = card.dataset.title || card.querySelector('h3')?.textContent?.trim();
        const buttons = Array.from(card.querySelectorAll('button'));
        if (!title) return;
        if (button === buttons[0]) window.watchMovie?.(title);
        if (button === buttons[1]) window.addToMyList?.(title);
      });
    };

    script.onerror = () => {
      console.error('LocoFlix could not load its existing portal.js functionality.');
    };

    document.body.appendChild(script);

    return () => {
      cancelled = true;
      document.removeEventListener('error', imageFallback, true);
      script.remove();
    };
  }, [addMovie, removeMovie, setTheme]);

  return null;
}
