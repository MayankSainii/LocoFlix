export default function Loader({ onComplete }) {
  return (
    <main className="loader-container">
      <div className="loader-logo">LOCO<span>FLIX</span></div>
      <div className="loader-circle" />
      <p className="loader-text">Preparing your entertainment...</p>
      <div className="loading-bar">
        <div className="loading-progress" onAnimationEnd={onComplete} />
      </div>
      <p className="loader-subtext">Your world of movies is loading</p>
    </main>
  );
}
