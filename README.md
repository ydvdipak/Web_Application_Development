# StorySpark — Story Starter Generator

A full-stack creative writing web application that pairs any **genre** with **2 random (or custom) objects** to synthesize an intriguing opening paragraph, complete with follow-up story questions, inline continuation drafting, favorites, and session history.

## Features

- **10 Distinct Genres**: Noir Mystery, Sci-Fi, Dark Fantasy, Cozy Mystery, Gothic Horror, Magical Realism, Historical Adventure, Cyberpunk, Literary Drama, and Whimsical Fable — each with bespoke settings, narrative conflicts, and dynamic UI accent themes.
- **50 Curated Objects + Custom Input**: Roll two distinct objects at once, lock either slot to keep it while re-rolling the other, pick from suggestions, or type any custom object (with automatic `a`/`an`/plural grammar handling).
- **Narrative Voice Controls**: Choose Hook Style (*In Medias Res*, *Startling Discovery*, *Atmospheric Slow Burn*, *Unreliable Confession*, or *Surprise*) and Point of View (*First*, *Close Third*, *Second*, or *Auto*).
- **Object Highlighting & Next-Beat Questions**: Highlights both objects inside the generated prose and supplies three tailored story-spark questions to push into paragraph two.
- **Continuation Studio**: Click **Continue Writing** to expand an inline draft editor pre-loaded with your opening paragraph, live word count, clipboard copy, and `.md` export.
- **Archive & Favorites**: Persists recent rolls and saved favorites in `localStorage` with instant search, one-click restore, and Markdown export.
- **Light & Dark Themes**: Toggle between *Parchment* (light) and *Midnight* (dark) modes.
- **Zero-Dependency Node.js Server & REST API**: Includes static serving plus `/api/health`, `/api/genres`, `/api/objects`, `/api/roll`, and `/api/generate`.

## Getting Started

```bash
npm start
```

Open `http://127.0.0.1:3000` in your browser.

### Run Tests

```bash
npm test
```

## Project Structure

- `shared/generator.js` — Shared ES module containing genre data, 50-object library, grammar formatter, deterministic PRNG, and paragraph synthesis engine.
- `server.js` — Node.js HTTP server serving static assets and JSON API endpoints.
- `public/index.html`, `public/styles.css`, `public/app.js` — Responsive editorial studio frontend.
- `tests/generator.test.js` — Unit and HTTP integration tests using `node:test`.
