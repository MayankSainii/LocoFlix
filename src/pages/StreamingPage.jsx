import React from 'react';
import MovieGrid from '../components/MovieGrid.jsx';
import MyList from '../components/MyList.jsx';
import { popularMovies, hindiMovies, bollywoodMovies } from '../data/movies.js';

export default function StreamingPage() {
  return (
<div id={"streamingPage"} className={"hidden"}>
      <header className={"stream-header"}>
        <nav className={"stream-navbar"}>
          <a href={"#"} className={"logo"}>
            {" LOCO"}
            <span>
              {"FLIX"}
            </span>
          </a>
          <button className={"stream-menu-button"} onClick={() => window.toggleStreamMenu()}>
            <i className={"fa-solid fa-bars"}></i>
          </button>
          <div className={"stream-links"} id={"streamLinks"}>
            <a href={"#popular"}>
              {" Popular "}
            </a>
            <a href={"#continue"}>
              {" Continue Watching "}
            </a>
            <a href={"#top5"}>
              {" Top 5 "}
            </a>
            <a href={"#hindi"}>
              {" Latest Hindi "}
            </a>
            <a href={"#bollywood"}>
              {" Bollywood "}
            </a>
            <a href={"#mylist"}>
              {" My List "}
            </a>
          </div>
          <div className={"stream-actions"}>
            <div className={"search-box"}>
              <input type={"search"} id={"searchInput"} placeholder={"Search movies..."} onInput={() => window.searchMovies()} />
              <i className={"fa-solid fa-magnifying-glass"}></i>
            </div>
            <button className={"icon-button"} onClick={() => window.toggleNotifications()}>
              <i className={"fa-regular fa-bell"}></i>
              <span className={"notification-dot"}></span>
            </button>
            <button className={"profile-button"} onClick={() => window.toggleProfile()}>
              <i className={"fa-solid fa-user"}></i>
            </button>
          </div>
        </nav>
      </header>
      <aside className={"notification-panel"} id={"notificationPanel"}>
        <h3>
          {" Notifications "}
        </h3>
        <article>
          <i className={"fa-solid fa-film"}></i>
          <p>
            {" New movies have been added. "}
          </p>
        </article>
        <article>
          <i className={"fa-solid fa-crown"}></i>
          <p>
            {" Premium content is now available. "}
          </p>
        </article>
        <article>
          <i className={"fa-solid fa-fire"}></i>
          <p>
            {" Check today's Top 10 movies. "}
          </p>
        </article>
      </aside>
      <aside className={"profile-panel"} id={"profilePanel"}>
        <div className={"profile-heading"}>
          <div className={"profile-avatar"}>
            <i className={"fa-solid fa-user"}></i>
          </div>
          <div className={"profile-info"}>
            <strong id={"profileName"}>
              {" LocoFlix User "}
            </strong>
            <small id={"profileEmail"}>
              {" user@example.com "}
            </small>
            <small id={"profileStatus"}>
              {" Premium Member "}
            </small>
          </div>
        </div>
        <button onClick={() => window.openPremium()} className={"primary-button premium-main-button"}>
          <i className={"fa-solid fa-crown"}></i>
          {" Get Premium "}
        </button>
        <button onClick={() => window.logout()}>
          <i className={"fa-solid fa-right-from-bracket"}></i>
          {" Logout "}
        </button>
      </aside>
      <section id={"searchSection"} className={"stream-section hidden"}>
        <header className={"stream-section-heading"}>
          <h2>
            {" Search Results "}
          </h2>
        </header>
        <div id={"searchResults"} className={"movie-grid"}></div>
      </section>
      <section className={"stream-hero"}>
        <div className={"stream-hero-content"}>
          <p className={"hero-label"}>
            {" #1 TRENDING MOVIE "}
          </p>
          <h1>
            {" The Dark Knight "}
          </h1>
          <div className={"movie-meta"}>
            <span>
              {" 2026 "}
            </span>
            <span>
              {" 2h 32m "}
            </span>
            <span>
              {" U/A 16+ "}
            </span>
            <span>
              {" Action "}
            </span>
          </div>
          <p>
            {" When darkness rises, a hero must stand against the greatest threat the city has ever faced. "}
          </p>
          <div className={"stream-hero-buttons"}>
            <button className={"primary-button"} onClick={() => window.watchMovie('The Dark Knight')}>
              <i className={"fa-solid fa-play"}></i>
              {" Watch Now "}
            </button>
            <button className={"secondary-button"} onClick={() => window.addToMyList('The Dark Knight')}>
              <i className={"fa-solid fa-plus"}></i>
              {" My List "}
            </button>
          </div>
        </div>
      </section>
      <section id={"popular"} className={"stream-section"}>
        <header className={"stream-section-heading"}>
          <h2>
            {" Popular Movies "}
          </h2>
          <div className={"slider-buttons"}>
            <button onClick={() => window.slideLeft('popularSlider')}>
              <i className={"fa-solid fa-chevron-left"}></i>
            </button>
            <button onClick={() => window.slideRight('popularSlider')}>
              <i className={"fa-solid fa-chevron-right"}></i>
            </button>
          </div>
        </header>
        <div className={"movie-slider"} id={"popularSlider"}>
          { <MovieGrid variant="stream" movies={popularMovies} /> }
        </div>
      </section>
      <section id={"continue"} className={"stream-section"}>
        <header className={"stream-section-heading"}>
          <h2>
            {" Continue Watching "}
          </h2>
          <div className={"slider-buttons"}>
            <button onClick={() => window.slideLeft('continueSlider')}>
              <i className={"fa-solid fa-chevron-left"}></i>
            </button>
            <button onClick={() => window.slideRight('continueSlider')}>
              <i className={"fa-solid fa-chevron-right"}></i>
            </button>
          </div>
        </header>
        <div className={"movie-slider"} id={"continueSlider"}>
          <article className={"continue-card"}>
            <img src={"https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg"} alt={"Wonder Woman"} />
            <div className={"watch-progress"}>
              <div style={{ width: "65%" }}></div>
            </div>
            <p>
              {" 65% watched "}
            </p>
          </article>
          <article className={"continue-card"}>
            <img src={"https://image.tmdb.org/t/p/w500/5KCVkau1HEl7ZzfPsKAPM0sMiKc.jpg"} alt={"Movie"} />
            <div className={"watch-progress"}>
              <div style={{ width: "40%" }}></div>
            </div>
            <p>
              {" 40% watched "}
            </p>
          </article>
          <article className={"continue-card"}>
            <img src={"https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg"} alt={"Movie"} />
            <div className={"watch-progress"}>
              <div style={{ width: "80%" }}></div>
            </div>
            <p>
              {" 80% watched "}
            </p>
          </article>
        </div>
      </section>
      <section id={"top5"} className={"stream-section"}>
        <header className={"stream-section-heading"}>
          <h2>
            {" Top 5 Today "}
          </h2>
        </header>
        <div className={"top-ten-slider"}>
          <article className={"top-five-card"}>
            <span>
              {"1"}
            </span>
            <img src={"https://image.tmdb.org/t/p/w500/8UlWHLMpgZm9bx6QYh0NFoq67TZ.jpg"} alt={"Movie 1"} />
          </article>
          <article className={"top-five-card"}>
            <span>
              {"2"}
            </span>
            <img src={"https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"} alt={"Movie 2"} />
          </article>
          <article className={"top-five-card"}>
            <span>
              {"3"}
            </span>
            <img src={"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"} alt={"Movie 3"} />
          </article>
          <article className={"top-five-card"}>
            <span>
              {"4"}
            </span>
            <img src={"https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"} alt={"Movie 4"} />
          </article>
          <article className={"top-five-card"}>
            <span>
              {"5"}
            </span>
            <img src={"https://image.tmdb.org/t/p/w500/6FfCtAuVAW8XJjZ7eWeLibRLWTw.jpg"} alt={"Movie 5"} />
          </article>
        </div>
      </section>
      <section id={"hindi"} className={"stream-section"}>
        <header className={"stream-section-heading"}>
          <h2>
            {" Latest Hindi "}
          </h2>
          <div className={"slider-buttons"}>
            <button onClick={() => window.slideLeft('hindiSlider')}>
              <i className={"fa-solid fa-chevron-left"}></i>
            </button>
            <button onClick={() => window.slideRight('hindiSlider')}>
              <i className={"fa-solid fa-chevron-right"}></i>
            </button>
          </div>
        </header>
        <div className={"movie-slider"} id={"hindiSlider"}>
          { <MovieGrid variant="stream" movies={hindiMovies} /> }
        </div>
      </section>
      <section id={"bollywood"} className={"stream-section"}>
        <header className={"stream-section-heading"}>
          <h2>
            {" Latest Bollywood "}
          </h2>
          <div className={"slider-buttons"}>
            <button onClick={() => window.slideLeft('bollywoodSlider')}>
              <i className={"fa-solid fa-chevron-left"}></i>
            </button>
            <button onClick={() => window.slideRight('bollywoodSlider')}>
              <i className={"fa-solid fa-chevron-right"}></i>
            </button>
          </div>
        </header>
        <div className={"movie-slider"} id={"bollywoodSlider"}>
          { <MovieGrid variant="stream" movies={bollywoodMovies} /> }
        </div>
      </section>
      <section id={"mylist"} className={"stream-section"}>
        <header className={"stream-section-heading"}>
          <h2>
            {" My List "}
          </h2>
        </header>
        <div id={"myListContainer"} className={"movie-grid"}>
          { <MyList /> }
        </div>
      </section>
      <section className={"premium-section"}>
        <div className={"premium-inner"}>
          <i className={"fa-solid fa-crown"}></i>
          <p className={"section-label"}>
            {" PREMIUM EXPERIENCE "}
          </p>
          <h2>
            {" Take Your Entertainment To The Next Level "}
          </h2>
          <p>
            {" Enjoy an enhanced streaming experience with our premium plans. "}
          </p>
          <button onClick={() => window.openPremium()} className={"primary-button"}>
            {" Get Premium "}
          </button>
        </div>
      </section>
      <footer className={"site-footer"}>
        <div className={"footer-bottom"}>
          <p>
            {" © 2026 LocoFlix. All Rights Reserved. "}
          </p>
          <button onClick={() => window.logout()} className={"logout-footer-button"}>
            {" Logout "}
          </button>
        </div>
      </footer>
      <button className={"scroll-top"} id={"scrollTop"} onClick={() => window.scrollToTop()}>
        <i className={"fa-solid fa-arrow-up"}></i>
      </button>
    </div>
  );
}
