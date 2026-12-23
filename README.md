# Flixora

Flixora is a frontend-only movie discovery app built with React, Vite, React Router, Bootstrap, and Tailwind CSS. There is no backend. Demo accounts, profiles, settings, and My List are saved in browser `localStorage`.

## Run the project

1. Install Node.js LTS if it is not already installed.
2. Open the `Flixora` folder in VS Code.
3. Choose **Terminal → New Terminal** and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local address printed in the terminal, usually `http://localhost:5173`.
5. Create an account, make a profile, and explore the catalogue.

To create a fresh Vite project from a terminal, use:

```bash
npm create vite@latest flixora -- --template react
cd flixora
npm install
npm install react-router-dom@6 bootstrap
npm install -D tailwindcss@3.4 postcss autoprefixer
```

The fallback catalogue works without a key. Copy `.env.example` to `.env`, add `VITE_TMDB_KEY=your_actual_key`, and restart Vite to enable live TMDB data. Create a free TMDB account and request an API key in account settings. The frontend key is visible in the browser, so this demo should not be used as a production service.

## Media files

Add your own `sample-video.mp4` and `intro-audio.mp3` files to `public/media/` to use the Landing page video and audio controls. The rest of the app runs without these optional files.

## Main features

- Local demo signup, sign-in, profile creation, and sign out.
- Trending, top-rated, genre, search, movie details, trailer and cast data when available, and similar movies.
- My List, account profile, plan selection, settings, and a JavaScript basics page.
- Twelve fallback movies in `public/data/movies.json` when TMDB is unavailable.
- Responsive dark styling and reduced-motion support.

Demo passwords are stored in plain text in this browser's localStorage. Use a made-up password for this classroom project.

## Project map

```text
public/       Fallback movie data and optional media/images
src/api/      TMDB and fallback requests
src/context/  AuthContext and ListContext providers
src/hooks/    Fetch, localStorage, debounce, and catalogue hooks
src/components/ Reusable UI components, each in its own folder
src/forms/    Signup, login, and profile forms with validation
src/pages/    Route pages and nested account pages
src/routes/   Route table, protected route, and path constants
src/styles/   Theme variables, reset, global styles, motion, Bootstrap overrides
src/utils/    Reusable formatting, array, and storage helpers
src/constants/ Shared genre, plan, and app configuration
```

## Topic examples

| Course area | Example files |
| --- | --- |
| React entry and render order | `index.html`, `src/main.jsx`, `src/App.jsx` |
| Components and CSS Modules | `src/components/*/` |
| Context, hooks, and local state | `src/context/`, `src/hooks/` |
| Routing and protected routes | `src/routes/` |
| Controlled forms and validation | `src/forms/` |
| Fetch, promises, async/await, fallback data | `src/api/` |
| Tables, arrays, DOM events, and state examples | `src/pages/JsBasics/` |
| Bootstrap and responsive styling | Login/signup, account pages, `src/styles/` |
