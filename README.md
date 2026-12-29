# Danielle Canchola Portfolio

My personal portfolio site, featuring selected front-end work from Sprout Social and my resume.

https://www.daniellecanchola.dev/

## Built with

- [Next.js 16](https://nextjs.org) (App Router) and React 19
- TypeScript
- Tailwind CSS 4 and Sass modules

## Highlights

- **Animated hero:** an inline SVG illustration with staggered, CSS-only diamond animations and separate desktop and mobile artwork. The hero photo is preloaded for a fast first paint.
- **Scroll-aware navigation:** the nav changes style as it moves from the light hero section to a frosted look over the content below.
- **Fade-in on scroll:** a reusable `FadeInOnView` component built on a small `useInView` hook (Intersection Observer). It respects `prefers-reduced-motion`.
- **Data-driven content:** projects and resume entries live in typed data files ([app/projects/projects.ts](app/projects/projects.ts), [app/resume.ts](app/resume.ts)), which also generate each project page's metadata and Open Graph tags.

## Project structure

```
app/
  page.tsx          Home page (hero, portfolio, resume, contact)
  projects/         Project detail pages and shared project layout
  hooks/            Custom hooks
  resume.ts         Resume data
components/         Reusable UI components (Navigation, HeroSVG, ProjectCard, …)
public/             Images and resume PDF
```

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

- `npm run build` builds the site for production.
- `npm run start` serves the production build.
- `npm run lint` runs ESLint.
