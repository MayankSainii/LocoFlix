import { useApp } from '../hooks/useApp.js';

export default function MyList() {
  const { myList, removeMovie } = useApp();

  if (myList.length === 0) {
    return (
      <div className="empty-list">
        <i className="fa-solid fa-bookmark" />
        <h3>Your list is empty</h3>
        <p>Add movies using the + button.</p>
      </div>
    );
  }

  return myList.map((title) => (
    <article className="movie-card" key={title} data-title={title}>
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '20px',
        background: 'linear-gradient(135deg,#300808,#111)',
      }}>
        <div>
          <i className="fa-solid fa-film" style={{ color: '#e50914', fontSize: '35px', marginBottom: '15px' }} />
          <h3>{title}</h3>
          <button
            type="button"
            className="wishlist-watch-button"
            style={{ marginTop: '15px', padding: '8px 14px', border: 0, borderRadius: '4px', cursor: 'pointer' }}
            onClick={() => window.watchMovie(title)}
          >
            <i className="fa-solid fa-play" /> Watch
          </button>
          <button
            type="button"
            className="wishlist-remove-button"
            style={{ marginTop: '10px', padding: '8px 14px', border: 0, borderRadius: '4px', background: '#e50914', color: 'white', cursor: 'pointer' }}
            onClick={() => {
              if (window.confirm(`Are you sure you want to remove ${title} from My List?`)) {
                removeMovie(title);
                window.alert(`${title} has been removed from My List.`);
              }
            }}
          >
            <i className="fa-solid fa-trash" /> Remove
          </button>
        </div>
      </div>
    </article>
  ));
}
