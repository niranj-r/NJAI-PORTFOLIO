# Refactoring & Optimization Report

## 1. Original Codebase Issues Identified
- **No centralized CSS variables:** Zero `:root` custom properties; colors (`#ff4d00`, `#d67a55`, etc.) and font stacks were hardcoded across 25 CSS files.
- **Redundant & unconverted raster assets:** 25 `.png` files remained in `src/assets/` alongside their `.webp` counterparts, plus 3 unconverted `.png` files (`fol_bg.png`, `fol_pixel_art.png`, `fol_store_scene.png`) and 3 unreferenced/typo files (`frame10hove.webp`, `Frame 1261153098.png`, `table/side.png`).
- **Stale PNG imports:** `src/pages/Testimonials.jsx` imported `sr-logo.png` and `sr-photo.png` instead of their `.webp` equivalents, and `src/data/works.json` referenced `fol_*.png`.

## 2. Changes Made
- **Created `src/styles/variables.css`:** Centralized brand/accent colors, neutral surfaces, typography stacks, border radii, and transition timings extracted from the existing stylesheets.
- **Imported `variables.css` in `src/index.js`:** Made design tokens available globally before `index.css`.
- **Applied CSS variables:** Replaced hardcoded `#ff4d00` and `#d67a55` with `var(--color-accent)` and `var(--color-accent-warm)` across 7 stylesheets (`AboutPage.css`, `BlogDetailPage.css`, `Frame2.css`, `NotFoundPage.css`, `ServiceDetailPage.css`, `SpecialMentions.css`, `WorkDetailPage.css`).
- **Updated asset references:** Updated `src/pages/Testimonials.jsx` to import `sr-logo.webp` and `sr-photo.webp`, and `src/data/works.json` to reference `fol_bg.webp`, `fol_pixel_art.webp`, and `fol_store_scene.webp`.
- **Converted & cleaned up images:** Converted `fol_bg.png`, `fol_pixel_art.png`, and `fol_store_scene.png` to `.webp` (`sharp`, `quality: 80`), and removed 28 redundant `.png` and unused asset files, freeing **37.57 MB**.
- **Updated documentation:** Updated `README.md` and generated `REFACTORING_REPORT.md`.

## 3. Known Remaining Issues
- `public/nowhere/textures/` contains `.jpg` and `.avif` Three.js textures that were intentionally left untouched to preserve 3D material compatibility.
