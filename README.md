# PROFIT PANTHERS — Digital Growth & Creative Agency

Official website codebase for **PROFIT PANTHERS** ([profitpanthers.com](https://profitpanthers.com)), a digital growth and creative agency specializing in Performance Marketing, Social Media Marketing, and Shopify Development.

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **UI Library:** React
- **Styling:** Tailwind CSS v4
- **Motion & Smooth Scroll:** GSAP, GSAP ScrollTrigger, Lenis
- **3D Visuals:** Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`
- **Icons:** Lucide React

---

## Features

- **Editorial Brand Identity:** Built around the official Profit Panthers palette (`#FFC20E`, `#071A2E`, `#F2D6AA`, `#151515`, `#FFFFFF`) and the official emblem at `/public/images/logo.png`.
- **Interactive 3D Hero Emblem:** Lightweight, mouse-reactive 3D coin/growth visual in React Three Fiber with automatic fallback for `prefers-reduced-motion` and low-powered devices.
- **Synchronized Smooth Scrolling:** Lenis smooth scroll synchronized with GSAP ScrollTrigger and `gsap.ticker`.
- **Modular Homepage Sections:**
  1. Sticky Responsive Navigation & Animated Mobile Drawer
  2. Hero with Expressive Typography & 3D Emblem
  3. 10-Brand Partner Roster Showcase (editable onboarding slots)
  4. Editorial About Section
  5. Interactive Services Split-Showcase
  6. Why Profit Panthers Philosophy
  7. Filterable Selected Work Showcase
  8. Interactive 5-Stage Process (`Discover → Strategize → Create → Launch → Optimize`)
  9. Final CTA & Footer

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
│   │   │   ├── Reveal.tsx
│   │   │   └── SmoothScroll.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── BrandShowcase.tsx
│   │   │   ├── FinalCTA.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── SelectedWork.tsx
│   │   │   ├── Services.tsx
│   │   │   └── WhyUs.tsx
│   │   └── three/
│   │       └── HeroScene.tsx
│   ├── data/
│   │   ├── clients.ts
│   │   ├── process.ts
│   │   ├── projects.ts
│   │   └── services.ts
│   ├── hooks/
│   │   └── useReducedMotion.ts
│   ├── lib/
│   │   └── gsap.ts
│   └── types/
│       └── index.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Prerequisites

- **Node.js:** v20.x or later (tested on Node v24.x)
- **npm:** v10.x or later

---

## Installation & Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production Build & Linting

```bash
# Run ESLint
npm run lint

# Build for production
npm run build

# Start production server
npm run start
```

---

## Environment Variables

No environment variables are currently required for the static/client-facing homepage. If analytics, CMS, or form endpoints are added later, place them in `.env.local` (which is ignored by `.gitignore`) and document keys in `.env.example`.

---

## Adding Client Logos, Projects, and Social Links

### 1. Client Logos (`src/data/clients.ts`)
Place approved client logos in `public/images/clients/` and update `CLIENT_SHOWCASE_SLOTS`:

```ts
{
  id: "brand-01",
  slotNumber: "01",
  name: "Client Brand Name",
  logoPath: "/images/clients/client-01.png",
  category: "D2C & E-Commerce",
  status: "active",
}
```

### 2. Portfolio Projects (`src/data/projects.ts`)
Place approved project imagery in `public/images/projects/` and update `SELECTED_PROJECTS`:

```ts
{
  id: "engagement-01",
  index: "01",
  clientName: "Client Brand Name",
  title: "Project Title",
  category: "Full-Funnel Growth",
  scope: ["Shopify Development", "Performance Marketing"],
  summary: "Verified project summary.",
  imagePath: "/images/projects/project-01.webp",
  featured: true,
  status: "published",
}
```

### 3. Social Links (`src/data/process.ts`)
Add verified social profile URLs to `SOCIAL_LINKS`:

```ts
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", href: "https://instagram.com/..." },
  { label: "LinkedIn", href: "https://linkedin.com/company/..." },
];
```

---

## GitHub Workflow

- Work exclusively on the `main` branch.
- Remote origin: `https://github.com/Welkin55/profitpanthers.git`
- Never commit `.env.local` or secrets.

---

## Vercel Deployment & Custom Domain

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import the `Welkin55/profitpanthers` GitHub repository.
3. Keep the framework preset as **Next.js** (build command: `npm run build`, output: `.next`).
4. Click **Deploy**.
5. To attach the custom domain (`profitpanthers.com`):
   - Go to **Project Settings → Domains** in Vercel.
   - Add `profitpanthers.com` and `www.profitpanthers.com`.
   - Configure the `A` / `CNAME` DNS records provided by Vercel at your domain registrar.

---

## Contact

Business Inquiries: [Marketing@profitpanthers.com](mailto:Marketing@profitpanthers.com)
