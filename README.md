# BWEB Studio

Boutique digital studio landing page — React + Vite, bilingual (EN / PT), Vercel-ready.

## Stack

- **React 18** + **Vite 5** (no framework lock-in, fast builds)
- Plain CSS with design tokens in [src/styles/global.css](src/styles/global.css)
- Bilingual content in [src/content/copy.js](src/content/copy.js)
- Language state via React Context + `localStorage` ([src/hooks/useLanguage.jsx](src/hooks/useLanguage.jsx))

## Scripts

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # build for production (output: dist/)
npm run preview  # preview the production build locally
```

## Deploy to Vercel

The repo includes a [vercel.json](vercel.json) with a SPA rewrite. To deploy:

1. Push to GitHub.
2. Import the repo in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.

That's it. No env vars required.

## Project structure

```
public/
  favicon.ico, favicon.png, favicon-32.png
  images/
    logo-white.png   ← used on dark backgrounds
    logo-navy.png    ← used on light backgrounds
    logo-full.png    ← color variant
src/
  components/        ← Header, Hero, Services, Work, Process, Pricing, About, Contact, Footer
  content/copy.js    ← all EN/PT copy in one object
  hooks/             ← useLanguage, useReveal
  styles/global.css  ← design tokens + all component styles
  App.jsx, main.jsx
index.html           ← SEO meta, favicons, font preload
vercel.json
```

## Brand tokens

- Navy background: `#02142C`
- Accent blue: `#5DB8FF`
- Ivory: `#F7F3EA`
- Display: Fraunces · Body: Inter

The logo is **always rendered from PNG assets** (never CSS text) per brand spec.

## Editing content

All visible copy lives in [src/content/copy.js](src/content/copy.js) under `en` and `pt` keys with identical shape. To update text:

1. Open `src/content/copy.js`.
2. Edit the EN string and its PT counterpart.
3. Save — the dev server hot-reloads instantly.

## Contact form

The form is wired with a `mailto:` fallback so the site deploys without a backend.
When ready, replace the `onSubmit` handler in [src/components/Contact.jsx](src/components/Contact.jsx)
with a real integration (Resend, Formspree, Vercel serverless function, etc.). A `TODO`
comment marks the spot.

## License

© BWEB Studio. All rights reserved.
