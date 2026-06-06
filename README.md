# UA-95 — Vite + React

Premium corporate site for **UA-95**, rebuilt as a fast React SPA with **Vite**.
Same premium design as the static version — now componentized, code-split, and instant to develop.

## Run it

```bash
npm install      # once
npm run dev      # dev server with hot reload  → http://localhost:5173
npm run build    # production bundle → dist/
npm run preview  # serve the built dist/ locally
```

## Why it's fast
- **Vite** — sub-100ms dev start, instant hot module reload.
- **Code-split routes** — every page is `React.lazy()`-loaded, so the first paint ships a tiny bundle and each page loads only its own chunk (Home ≈ 2KB gzip, Services ≈ 0.8KB…). Core app ≈ **57KB gzip**.
- **Dependency-free animations** — no Framer Motion. A single shared `IntersectionObserver` (`src/hooks/observer.js`) drives all scroll reveals, and animations only touch `opacity`/`transform` → GPU-composited, 60fps, ~0 layout cost.
- **`content-visibility:auto`** on sections skips painting offscreen content.
- Images use `loading="lazy"` + `decoding="async"`; hero image is `fetchpriority="high"`.

## Structure
```
src/
  main.jsx              app entry (BrowserRouter)
  App.jsx               lazy routes + Suspense
  index.css             full design system (one file)
  components/
    Layout.jsx          chrome + scroll/hash handling + route fade
    Navbar / Topbar / Footer
    Preloader / CursorGlow / BackToTop
    Reveal.jsx          scroll-reveal wrapper (shared observer)
    Counter.jsx         count-up-on-view number
    Marquee / Banner / CTA / SectionHead / Cards
  pages/                Home, Company, Services, Products, Career, Contact
  data/content.js       ALL text + image URLs live here — edit once
  hooks/observer.js     single shared IntersectionObserver
```

## ✏️ Editing content
Almost everything (services, team, testimonials, stats, image URLs) lives in
**`src/data/content.js`** — change it there and every page updates.
Contact details / phone / email appear in `Topbar.jsx`, `Footer.jsx`, `Contact.jsx`.

## 📬 Make the contact form send
In `src/pages/Contact.jsx`, replace the `onSubmit` handler with a POST to
[Formspree](https://formspree.io) (free) or your own API.

## 🚀 Deploy
- **Netlify / Vercel / Cloudflare Pages** — framework auto-detected as Vite.
  Build command `npm run build`, publish dir `dist`. A `public/_redirects`
  (`/* /index.html 200`) is included so client-side routes work on refresh.

---
Built for Dhruv Kataria · UA-95
