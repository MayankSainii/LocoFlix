import { allMovies } from '../data/movies.js';

function preloadImage(url) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve({ url, loaded: true });
    image.onerror = () => resolve({ url, loaded: false });
    image.src = url;
  });
}

export function preloadMovieImages() {
  // Promise.all waits for every poster attempt; a failed image resolves as a result
  // so one unavailable poster never blocks the LocoFlix startup screen forever.
  return Promise.all(allMovies.map((movie) => preloadImage(movie.image)));
}
