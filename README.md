# LocoFlix React

LocoFlix has been converted into a React + Vite application using the component and context structure demonstrated in the supplied LearnSphere React project.

The original LocoFlix design, wording, CSS, login/signup modals, streaming sections, premium flow, search, sliders, and existing portal behavior are preserved. The original `streaming.css` and `portal.js` files are copied unchanged into `public/`. The original HTML has been converted into React page components, and the movie shelves are now rendered from JavaScript arrays.

## Run the project

Extract the ZIP, open the `LocoFlix-React` folder itself in VS Code, then run:

```bash
npm install
npm run dev
```

After the first installation, start the website with only:

```bash
npm run dev
```

Open the local URL Vite prints in the terminal (normally `http://localhost:5173`).

## Project structure

```text
locoflix-react/
├── public/
│   ├── portal.js              # Original JavaScript, unchanged
│   └── streaming.css          # Original CSS, unchanged
├── src/
│   ├── components/
│   │   ├── AuthModals.jsx
│   │   ├── LegacyBridge.jsx
│   │   ├── Loader.jsx
│   │   ├── MovieGrid.jsx
│   │   └── MyList.jsx
│   ├── context/
│   │   ├── AppContext.js
│   │   └── AppProvider.jsx
│   ├── data/
│   │   └── movies.js
│   ├── hooks/
│   │   └── useApp.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── StreamingPage.jsx
│   ├── services/
│   │   └── movieService.js
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   └── main.jsx
├── original-source/
│   ├── index.html
│   └── loader.html
├── index.html
├── package.json
└── vite.config.js
```

## Important preservation notes

- The React `Loader` component appears for 3.25 seconds at startup.
- The original website markup is converted into `HomePage.jsx`, `StreamingPage.jsx`, and `AuthModals.jsx`.
- The original movie posters, titles, genres, and CSS class names are retained.
- Existing login, registration, CAPTCHA, search, movie sliders, premium/payment demo, contact form, profile, and logout behavior continue to use the supplied `portal.js`.
- The original `portal.js` and `streaming.css` files are not edited.
- The React My List uses localStorage so saved movies remain after refresh.
