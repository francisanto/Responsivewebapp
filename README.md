# Ocourse — Compact Overview

This repository contains a responsive React landing page for a teaching platform built with Vite, Tailwind CSS and Framer Motion.

Run locally
- npm install
- npm run dev (development server)
- npm run build (production)

Files (key)
- `src/App.jsx` — app root: composes the page and manages `AuthModal` state.
- `src/main.jsx` — React entrypoint.
- `src/index.css` — Tailwind imports + small custom utilities.
- `src/components/Navbar.jsx` — top navigation and mobile menu.
- `src/components/Hero.jsx` — hero/intro section with word reveal + 3D/parallax intro animations.
- `src/components/Features.jsx` — feature cards with hover lift.
- `src/components/Courses.jsx` — course cards, images, ratings and enroll CTA.
- `src/components/Stats.jsx` — prominent stats section (counters) — now rendered here (not in the hero).
- `src/components/Testimonials.jsx` — testimonials carousel/cards.
- `src/components/CTA.jsx` — final call-to-action.
- `src/components/AuthModal.jsx` — sign-in / sign-up overlay.
- `src/components/Footer.jsx` — site footer (copyright, links).
- `src/components/FloatingBlobs.jsx` — background floating blob animations.

Animations (summary, where implemented)
- `Hero.jsx`:
  - Word reveal: staggered entrance for each word (Framer Motion variants).
  - 3D floating cards: continuous rotateX/rotateZ animations, subtle parallax via scroll.
  - CTA buttons: hover scale + small rotateY for 3D feel.
  - Scroll indicator: looping translate + rotate animations.

- `FloatingBlobs.jsx`:
  - Large blurred gradient blobs with slow x/y/scale loops for a premium background motion.

- `Courses.jsx`:
  - Card entrance: fade+slide with stagger.
  - Image hover: scale transform (zoom-in) and brightness tweak.
  - Category badge entrance animation.

- `Stats.jsx`:
  - Animated counters (incrementing numbers) with subtle entrance animations.
  - Cards use scale and shadow micro-interactions on hover.

- `Testimonials.jsx`, `Features.jsx`, `CTA.jsx`, `Navbar.jsx`, `Footer.jsx`:
  - Standard fade/slide entrances and hover micro-interactions where appropriate.

