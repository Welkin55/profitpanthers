# PROFIT PANTHERS — Phase 1 Website

Phase 1 of the official **PROFIT PANTHERS** website ([profitpanthers.com](https://profitpanthers.com)), focused exclusively on the **Navbar**, **Hero / Main Banner** (with an interactive custom-silhouette 3D brand logo), and **Footer**.

---

## Technology Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **UI Library:** React
- **Styling:** Tailwind CSS v4
- **Motion & Smooth Scroll:** GSAP, GSAP ScrollTrigger, Lenis
- **3D Rendering:** Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`
- **Icons:** Lucide React

---

## Installation & Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser after running `npm run dev`.

---

## Folder Structure

```text
profitpanthers/
├── public/
│   └── images/
│       └── logo.png
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── animations/
│   │   │   └── SmoothScroll.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   └── Hero.tsx
│   │   └── three/
│   │       └── HeroLogo3D.tsx
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   └── lib/
│       └── gsap.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Animation & 3D Implementation Overview

- **GSAP & Lenis (`src/components/animations/SmoothScroll.tsx`, `src/lib/gsap.ts`):** Lenis smooth scrolling is synchronized with GSAP ScrollTrigger via `gsap.ticker`. GSAP handles hero entrance reveals, sequential cycling capability statements, mobile drawer transitions, and footer ScrollTrigger reveals, with `gsap.context()` cleanup and `prefers-reduced-motion` support.
- **Interactive 3D Logo (`src/components/three/HeroLogo3D.tsx`):** Loads `/public/images/logo.png`, keys out the uniform background, traces the outer silhouette contours using Moore-Neighbor boundary tracing, and builds a beveled `THREE.ExtrudeGeometry` mesh with UV-mapped front/back faces and metallic `#0B2845` extruded sides. Supports mouse drag, touch gestures, damping inertia, and automatic slow rotation via `OrbitControls`, lazy-loaded with `next/dynamic` and `Suspense`.

---

## Replacing Logo Assets

To update the brand logo:
1. Replace `public/images/logo.png` with the new asset (preserving a uniform background if using runtime silhouette extraction, or a transparent PNG).
2. Restart `npm run dev` or rebuild (`npm run build`).

---

## GitHub & Vercel Deployment

1. Work on the `main` branch (`https://github.com/Welkin55/profitpanthers.git`).
2. Import the repository in [Vercel](https://vercel.com) using the **Next.js** framework preset (`npm run build`).
3. Add `profitpanthers.com` and `www.profitpanthers.com` under **Project Settings → Domains** and configure DNS records at your registrar.
