# Six mandatory React concepts in LocoFlix

This project follows the component/context organization of the supplied LearnSphere React project. The six required concepts are implemented in the actual LocoFlix application.

## 1. `useState()`

**Files:** `src/App.jsx`, `src/context/AppProvider.jsx`

- `App.jsx` uses `useState` to control the 3.25-second loading screen.
- `AppProvider.jsx` uses `useState` for the React My List and theme state.

## 2. `useContext()`

**Files:** `src/context/AppContext.js`, `src/context/AppProvider.jsx`, `src/hooks/useApp.js`, `src/components/MovieGrid.jsx`, `src/components/MyList.jsx`

- `AppContext` shares the My List and theme values across the app.
- `useApp()` reads the shared context.
- Movie cards read saved state from the context.
- The My List page section reads and updates the same shared list.

## 3. `useEffect()`

**Files:** `src/App.jsx`, `src/context/AppProvider.jsx`, `src/components/LegacyBridge.jsx`

- Starts movie poster preloading and applies the loader styles while the progress bar runs.
- Saves My List and theme changes to localStorage.
- Applies the selected theme to the document.
- Loads the original website JavaScript after React has mounted the page.

## 4. Promise

**File:** `src/services/movieService.js`

- `preloadImage()` returns a Promise for each poster image.
- `preloadMovieImages()` uses `Promise.all()` to preload all poster images.
- The progress bar runs for 3.25 seconds and opens the homepage when its animation finishes. Posters preload in parallel.

## 5. Images through an Array

**Files:** `src/data/movies.js`, `src/components/MovieGrid.jsx`

- Original LocoFlix poster details are stored in arrays.
- `MovieGrid.jsx` uses `.map()` to render the original preview, popular, Hindi, and Bollywood movie cards.
- The original movie names, genres, image URLs, and CSS classes are preserved.

## 6. Local Storage

**Files:** `src/utils/storage.js`, `src/context/AppProvider.jsx`

- `locoflixMyList` stores the React movie watchlist.
- `locoflixTheme` stores the theme preference.
- The original `portal.js` continues to use its original login and premium storage keys.

## Other React structure

- `src/main.jsx` is the React entry point.
- `src/pages/` contains page components.
- `src/components/` contains reusable UI components.
- `src/context/` contains shared application state.
- `src/hooks/` contains a reusable custom hook.
- `src/services/` contains asynchronous image loading logic.
- `src/data/` contains the movie arrays.
- `src/utils/` contains localStorage helpers.

## Viva demonstration

1. Open LocoFlix and show the 3.25-second loader.
2. Sign in or register, then open the streaming dashboard.
3. Add a movie to My List.
4. Refresh the page and show that the movie remains saved.
5. Toggle the theme and refresh to show that the preference is saved.
6. Explain how `useContext()` shares the same My List between movie cards and the My List section.
7. Explain how `Promise.all()` waits for the poster image loading attempts.
