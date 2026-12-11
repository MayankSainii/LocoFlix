import { useApp } from '../hooks/useApp.js';

export default function MovieGrid({ movies, variant }) {
  const { myList } = useApp();

  if (variant === 'preview') {
    return movies.map((movie) => (
      <article className="preview-card" key={movie.id}>
        <img src={movie.image} alt={movie.alt} loading="lazy" />
        <div className="preview-info">
          <h3>{movie.title}</h3>
          <p>{movie.genre}</p>
          <button type="button" onClick={() => window.openLogin()}>
            <i className="fa-solid fa-play" /> Watch
          </button>
        </div>
      </article>
    ));
  }

  return movies.map((movie) => {
    const saved = myList.includes(movie.title);
    return (
      <article className="movie-card" data-title={movie.title} key={movie.id}>
        <img src={movie.image} alt={movie.alt} loading="lazy" />
        <div className="movie-card-overlay">
          <h3>{movie.title}</h3>
          <p>{movie.genre}</p>
          <div>
            <button type="button" aria-label={`Watch ${movie.title}`} onClick={() => window.watchMovie(movie.title)}>
              <i className="fa-solid fa-play" />
            </button>
            <button
              type="button"
              aria-label={`${saved ? 'Already saved' : 'Add'} ${movie.title} to My List`}
              aria-pressed={saved}
              onClick={() => window.addToMyList(movie.title)}
            >
              <i className={`fa-solid ${saved ? 'fa-check' : 'fa-plus'}`} />
            </button>
          </div>
        </div>
      </article>
    );
  });
}
