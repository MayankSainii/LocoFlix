import React from 'react';
import MovieGrid from '../components/MovieGrid.jsx';
import { previewMovies } from '../data/movies.js';

export default function HomePage() {
  return (
<div id={"homePage"}>
      <header className={"site-header"}>
        <nav className={"navbar"}>
          <a href={"#home"} className={"logo"}>
            {" LOCO"}
            <span>
              {"FLIX"}
            </span>
          </a>
          <ul className={"nav-links"}>
            <li>
              <a href={"#home"}>
                {" Home "}
              </a>
            </li>
            <li>
              <a href={"#movies"}>
                {" Movies "}
              </a>
            </li>
            <li>
              <a href={"#about"}>
                {" About "}
              </a>
            </li>
            <li>
              <a href={"#contact"}>
                {" Contact Us "}
              </a>
            </li>
          </ul>
          <div className={"nav-buttons"}>
            <button className={"nav-login"} onClick={() => window.openLogin()}>
              {" Sign In "}
            </button>
            <button className={"nav-signup"} onClick={() => window.openSignup()}>
              {" Register "}
            </button>
            <button className={"hamburger"} id={"hamburger"} onClick={() => window.toggleMenu()}>
              <i className={"fa-solid fa-bars"}></i>
            </button>
          </div>
          <button id={"themeToggle"} className={"theme-toggle"}>
            {" 🌙 Dark Mode "}
          </button>
        </nav>
        <div className={"mobile-menu"} id={"mobileMenu"}>
          <a href={"#home"}>
            <i className={"fa-solid fa-house"}></i>
            {" Home "}
          </a>
          <a href={"#movies"}>
            <i className={"fa-solid fa-film"}></i>
            {" Movies "}
          </a>
          <a href={"#about"}>
            <i className={"fa-solid fa-circle-info"}></i>
            {" About Us "}
          </a>
          <a href={"#contact"}>
            <i className={"fa-solid fa-envelope"}></i>
            {" Contact Us "}
          </a>
          <button onClick={() => window.openLogin()}>
            {" Sign In "}
          </button>
          <button onClick={() => window.openSignup()}>
            {" Register "}
          </button>
        </div>
      </header>
      <main>
        <section id={"home"} className={"hero-section"}>
          <div className={"hero-content"}>
            <p className={"hero-label"}>
              {" UNLIMITED ENTERTAINMENT "}
            </p>
            <h1>
              {" Movies. "}
              <span>
                {"Shows."}
              </span>
              {" Memories. "}
            </h1>
            <p className={"hero-description"}>
              {" Welcome to LocoFlix, your entertainment destination for movies, shows and unforgettable stories. "}
            </p>
            <div className={"hero-buttons"}>
              <button className={"primary-button"} onClick={() => window.openLogin()}>
                <i className={"fa-solid fa-play"}></i>
                {" Watch Now "}
              </button>
              <button className={"secondary-button"} onClick={() => window.openSignup()}>
                {" Join LocoFlix "}
              </button>
            </div>
            <div className={"hero-features"}>
              <span>
                <i className={"fa-solid fa-check"}></i>
                {" HD Streaming "}
              </span>
              <span>
                <i className={"fa-solid fa-check"}></i>
                {" Multiple Genres "}
              </span>
              <span>
                <i className={"fa-solid fa-check"}></i>
                {" Watch Anywhere "}
              </span>
            </div>
          </div>
        </section>
        <section id={"movies"} className={"home-section protected-section"}>
          <header className={"section-header"}>
            <div>
              <p className={"section-label"}>
                {" EXPLORE "}
              </p>
              <h2>
                {" Popular Movies "}
              </h2>
            </div>
            <button onClick={() => window.openLogin()} className={"view-all-button"}>
              {" View All "}
              <i className={"fa-solid fa-arrow-right"}></i>
            </button>
          </header>
          <div className={"preview-grid"}>
            { <MovieGrid variant="preview" movies={previewMovies} /> }
          </div>
        </section>
        <section className={"features-section"}>
          <header className={"section-header centered"}>
            <p className={"section-label"}>
              {" WHY LOCOFLIX "}
            </p>
            <h2>
              {" Everything You Love "}
            </h2>
          </header>
          <div className={"feature-grid"}>
            <article className={"feature-box"}>
              <i className={"fa-solid fa-film"}></i>
              <h3>
                {" Huge Collection "}
              </h3>
              <p>
                {" Discover movies and entertainment from different genres and languages. "}
              </p>
            </article>
            <article className={"feature-box"}>
              <i className={"fa-solid fa-mobile-screen-button"}></i>
              <h3>
                {" Watch Anywhere "}
              </h3>
              <p>
                {" Enjoy your favourite content on desktop, tablet or mobile. "}
              </p>
            </article>
            <article className={"feature-box"}>
              <i className={"fa-solid fa-crown"}></i>
              <h3>
                {" Premium Experience "}
              </h3>
              <p>
                {" Unlock premium entertainment and exclusive content. "}
              </p>
            </article>
          </div>
        </section>
        <section id={"about"} className={"about-section protected-section"}>
          <div className={"about-image"}>
            <img src={"https://image.tmdb.org/t/p/original/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"} alt={"Movie theatre"} />
          </div>
          <article className={"about-content"}>
            <p className={"section-label"}>
              {" ABOUT US "}
            </p>
            <h2>
              {" Welcome to LocoFlix "}
            </h2>
            <p>
              {" LocoFlix is a college project based on the concept of a modern video streaming platform. "}
            </p>
            <p>
              {" Our objective is to create an attractive, responsive and user-friendly platform where users can discover movies and entertainment. "}
            </p>
            <p>
              {" The first version of this project focuses on HTML, CSS and basic JavaScript. Future versions can include React, databases, APIs and complete authentication. "}
            </p>
            <button className={"primary-button"} onClick={() => window.openLogin()}>
              {" Explore LocoFlix "}
            </button>
          </article>
        </section>
        <section id={"contact"} className={"contact-section protected-section"}>
          <header className={"section-header centered"}>
            <p className={"section-label"}>
              {" GET IN TOUCH "}
            </p>
            <h2>
              {" Contact Us "}
            </h2>
            <p>
              {" Have a question about our project? Send us a message. "}
            </p>
          </header>
          <div className={"contact-container"}>
            <form className={"contact-form"} onSubmit={(event) => window.submitContact(event)}>
              <div className={"form-row"}>
                <div className={"form-group"}>
                  <label htmlFor={"contactName"}>
                    {" Name "}
                  </label>
                  <input type={"text"} id={"contactName"} placeholder={"Enter your name"} required />
                </div>
                <div className={"form-group"}>
                  <label htmlFor={"contactEmail"}>
                    {" Email "}
                  </label>
                  <input type={"email"} id={"contactEmail"} placeholder={"Enter your email"} required />
                </div>
              </div>
              <div className={"form-group"}>
                <label htmlFor={"contactSubject"}>
                  {" Subject "}
                </label>
                <input type={"text"} id={"contactSubject"} placeholder={"Enter subject"} required />
              </div>
              <div className={"form-group"}>
                <label htmlFor={"contactMessage"}>
                  {" Message "}
                </label>
                <textarea id={"contactMessage"} rows={"6"} placeholder={"Write your message..."} required></textarea>
              </div>
              <button type={"submit"} className={"primary-button"}>
                <i className={"fa-solid fa-paper-plane"}></i>
                {" Send Message "}
              </button>
            </form>
            <aside className={"contact-details"}>
              <h3>
                {" Project Office "}
              </h3>
              <div className={"contact-item"}>
                <i className={"fa-solid fa-location-dot"}></i>
                <div>
                  <strong>
                    {" Address "}
                  </strong>
                  <p>
                    {" LocoFlix Project Office"}
                    <br />
                    {" Chitkara University Campus"}
                    <br />
                    {" Rajpura, Punjab, India "}
                  </p>
                </div>
              </div>
              <div className={"contact-item"}>
                <i className={"fa-solid fa-envelope"}></i>
                <div>
                  <strong>
                    {" Email "}
                  </strong>
                  <p>
                    {" locoflix.project@example.com "}
                  </p>
                </div>
              </div>
              <div className={"contact-item"}>
                <i className={"fa-solid fa-clock"}></i>
                <div>
                  <strong>
                    {" Working Hours "}
                  </strong>
                  <p>
                    {" Monday - Friday"}
                    <br />
                    {" 9:00 AM - 5:00 PM "}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <footer className={"site-footer"}>
        <div className={"footer-content"}>
          <section className={"footer-about"}>
            <div className={"footer-logo"}>
              {" LOCO"}
              <span>
                {"FLIX"}
              </span>
            </div>
            <p>
              {" A student-developed video streaming portal created using HTML, CSS and JavaScript. "}
            </p>
          </section>
          <section className={"footer-column"}>
            <h3>
              {" About Us "}
            </h3>
            <a href={"#about"}>
              {" Our Project "}
            </a>
            <a href={"#movies"}>
              {" Movies "}
            </a>
          </section>
          <section className={"footer-column"}>
            <h3>
              {" Contact Us "}
            </h3>
            <a href={"#contact"}>
              {" Contact Form "}
            </a>
            <a href={"#contact"}>
              {" Project Office "}
            </a>
          </section>
          <section className={"footer-column"}>
            <h3>
              {" Follow Us "}
            </h3>
            <div className={"social-icons"}>
              <a href={"#"} aria-label={"Instagram"}>
                <i className={"fa-brands fa-instagram"}></i>
              </a>
              <a href={"#"} aria-label={"Facebook"}>
                <i className={"fa-brands fa-facebook"}></i>
              </a>
              <a href={"#"} aria-label={"YouTube"}>
                <i className={"fa-brands fa-youtube"}></i>
              </a>
              <a href={"#"} aria-label={"X"}>
                <i className={"fa-brands fa-x-twitter"}></i>
              </a>
            </div>
          </section>
        </div>
        <div className={"footer-bottom"}>
          <p>
            {" © 2026 LocoFlix. All Rights Reserved. "}
          </p>
          <p>
            {" Academic Project "}
          </p>
        </div>
      </footer>
    </div>
  );
}
