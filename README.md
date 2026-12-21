# Mohamed Abdelaziem · Portfolio

Angular 22, built from the "MA portfolio website" design and the MA design system.
English at `/`, Arabic (RTL) at `/ar`. Both pages are prerendered to static HTML.

```bash
npm start          # dev server on http://localhost:4200
npm run build      # static site in dist/my-portfolio/browser
npm run preview    # serve the built site
```

Upload `dist/my-portfolio/browser` to any static host (Vercel, Netlify, GitHub Pages…).

## Where things are

- `src/app/content/content.ts`: all text, projects and contact links, English and Arabic.
- `src/app/home/`: the page template.
- `src/app/motion/motion.ts`: scroll reveal and count-up directives.
- `src/styles.css`: MA tokens, layout, RTL rules and motion. Every animation stops under `prefers-reduced-motion`.
- `public/assets/`: fonts, logos, portrait and project screenshots.
