# Raiyan Razi — Portfolio

Personal portfolio website built with React (Vite) + TypeScript + Tailwind CSS + Framer Motion.

## Tech Stack

- **React 19** + **TypeScript** via **Vite**
- **Tailwind CSS v4** (via `@tailwindcss/vite` plugin)
- **Framer Motion** for scroll-triggered animations
- **Lucide React** for icons
- Lazy-loaded sections for optimal performance
- **Claude-inspired design system** — warm ivory/clay palette, **light theme by default**
- Floating **theme selector** (bottom-left): Light / Dark / System, persisted to `localStorage` with no flash-of-incorrect-theme on load

## Quick Start

```bash
cd portfolio
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Sticky nav with active-section highlight
│   ├── ThemeToggle.tsx     # Floating bottom-left Light/Dark/System selector
│   ├── FadeIn.tsx          # Scroll-triggered fade/slide wrapper
│   ├── SectionHeader.tsx
│   └── ArchDiagram.tsx     # Architecture diagram for system design cards
├── sections/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Skills.tsx
│   ├── SystemDesign.tsx
│   ├── Achievements.tsx
│   ├── Education.tsx
│   └── Footer.tsx
├── data/
│   └── portfolio.ts        # ← Edit all resume content here
├── hooks/
│   ├── useTheme.ts         # Light/Dark/System theme (light default, localStorage)
│   └── useActiveSection.ts # IntersectionObserver nav highlight
└── index.css               # Tailwind + CSS custom properties
```

## Updating Content

All resume content lives in **`src/data/portfolio.ts`**. Exported constants:

| Export | What to edit |
|---|---|
| `personal` | Name, email, LinkedIn, LeetCode, tagline |
| `experience` | Job entries with highlights + stack |
| `skillCategories` | Grouped skill chips |
| `systemDesignCases` | Architecture case studies + diagrams |
| `achievements` | Highlight cards |
| `education` | Degree info |

## Deploying

### Vercel (recommended)
```bash
npm i -g vercel && vercel
```

### Netlify
```bash
npm run build
# drag the dist/ folder to app.netlify.com/drop
```

Both platforms auto-detect Vite — just connect the repo and it deploys on push.
