# NJAI Portfolio

Personal portfolio website for Niranj R, built with React, Framer Motion, Three.js (`@react-three/fiber`), and Sanity CMS.

## Technology Stack

- **Frontend:** React 19, Create React App (`react-scripts`)
- **Animations & 3D:** Framer Motion, Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`
- **CMS:** Sanity (`@sanity/client`, `@sanity/image-url`, `@portabletext/react`)
- **Image Optimization:** `sharp` (WebP conversion via `optimize.mjs`)

## Installation & Development

```bash
npm install
npm start
```

## Production Build

```bash
npm run build
```

## Project Structure

- `src/pages/` — Route-level page components (`AboutPage.jsx`, `WorkPage.jsx`, `BlogPage.jsx`, etc.)
- `src/components/` — Reusable UI, modal, and 3D museum components
- `src/styles/` — Centralized design tokens (`variables.css`) and page/component stylesheets
- `src/assets/` — Optimized `.webp` and `.svg` assets
- `src/data/` — Static data (`works.json`, `blogs.json`, `rolesTimeline.js`)
- `src/lib/` — Sanity client and GROQ queries

## CSS Architecture & Design Tokens

- Global design tokens (brand/accent colors, neutral surfaces, font families, border radii, and transitions) are centralized in `src/styles/variables.css` and imported in `src/index.js`.
- Page-specific stylesheets live in `src/styles/` with matching PascalCase filenames (e.g., `AboutPage.jsx` → `AboutPage.css`).

## Image Optimization

- All raster images in `src/assets/` are stored in `.webp` format (converted with `sharp` at `quality: 80`).
- Vector logos and icons remain `.svg`.
