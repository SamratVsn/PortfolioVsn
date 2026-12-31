# PortfolioVsn

Personal portfolio of [Samrat Parajuli](https://samratparajuli.com/) (SamratVsn) — a Software & Android Engineer and first-semester Computer Engineering student at National College of Engineering (IOE, Lalitpur), Nepal. Builds native Android apps with Kotlin and Jetpack Compose, cross-platform Flutter clients, Kotlin Spring Boot services, and React/Vite web builds; creates Kotlin Talks and writes in public.

The person, role, specialty, tagline, contact details, and social links live in one place: [`src/content/site.js`](src/content/site.js). The SEO builder, prerendered JSON-LD, header, footer, hero, About, Contact, `llms.txt`, and this README all derive from it. The four-side narrative (Developer, Student, Creator, Ethos) and build notes live in [`src/content/work.js`](src/content/work.js).

Built with React 19, Vite 7, Tailwind CSS 4, and React Router 7, using a fixed Deep Royal Blue + Nordic Steel palette. Every route is prerendered to static HTML at build time and hydrated on the client, so crawlers and social scrapers get real markup without a Node server.

**Live:** [samratparajuli.com](https://samratparajuli.com/) · **Blog:** [blog.samratparajuli0.com.np](https://blog.samratparajuli0.com.np/)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 4 (fixed Deep Royal Blue + Nordic Steel tokens) |
| Routing | React Router 7 |
| Motion | CSS transitions with `prefers-reduced-motion`; Framer Motion kept off the home page bundle |
| Icons | Lucide React, React Icons |
| SEO | Built-in `src/Components/seoHead.js` + prerender (React 19, no helmet) |
| Email | EmailJS |
| Hosting | Cloudflare Workers static assets (`wrangler.jsonc`, `public/_redirects`, `public/_headers`) |

## Routes

| Route | Content |
|---|---|
| `/` | Landing page: architectural hero, About (four sides), Featured Builds, Skills, Student, Creator (`/#creator`), Ethos (`/#ethos`), Testimonials, Contact CTA |
| `/about` | Full bio, four sides, student journey, skills, creator work, ethos |
| `/contact` | Contact form with EmailJS integration |
| `/projects` | Project grid with category filtering |
| `/projects/avalokan` | Avalokan — native Android heritage explorer for Nepal with a Nepal-only MapLibre/OpenFreeMap map, local Add Places, and a Firestore-backed Room cache (Kotlin, Compose, Firebase) |
| `/projects/todo` | Tasks — Android productivity app (Kotlin, Compose, Room, v1.1.0 → v2.1.0) |
| `/projects/themovie` | The Movie App — TMDB browser (Kotlin, Compose, Retrofit) |
| `/projects/juicetracker` | Juice Tracker — Compose + Views interop (Kotlin, Room) |
| `/projects/kathmandu` | Kathmandu My-City — Material 3 recommendation app |
| `/projects/sms` | Student Management System (C, CLI, file I/O) |
| `/projects/bmsk` | Bank Management System (Kotlin, OOP, CLI) |
| `/projects/blogvsn` | BlogVsn Platform (React 19, Google sign-in, Blogger API) |
| `/projects/this` | Portfolio meta-project deep dive |
| `/privacy` | Privacy policy |
| `*` | 404 page (prerendered as `404.html`, served with a real 404 status, `noindex`) |

Creator and Ethos are home-page anchors (`/#creator`, `/#ethos`), not separate routes.

## Links

- Portfolio: [https://samratparajuli.com/](https://samratparajuli.com/)
- Blog: [https://blog.samratparajuli0.com.np/](https://blog.samratparajuli0.com.np/) — long-form writing
- GitHub: [https://github.com/SamratVsn](https://github.com/SamratVsn)
- LinkedIn: [https://www.linkedin.com/in/samratvsn/](https://www.linkedin.com/in/samratvsn/)
- Medium: [https://medium.com/@samratvsn](https://medium.com/@samratvsn)
- Dev.to: [https://dev.to/samratvsn](https://dev.to/samratvsn)
- X (Twitter): [https://x.com/SamratVsn](https://x.com/SamratVsn)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
npm run preview
```

The build runs `vite build`, then `scripts/prerender.mjs` renders every route in
`src/content/routes.js` to static HTML, generates `dist/sitemap.xml` from the same
route manifest, and validates `dist/_redirects`, `dist/_headers`, and `wrangler.jsonc`
against it.

### Verify

```bash
npm run lint
npm run build
npm run check
```

`npm run check` runs:

- `check:contrast` — token values in `src/index.css` and WCAG AA contrast pairs
- `check:dist` — route/HTML parity, canonicals, links, JSON-LD, CSP, OG dimensions
- `check:budget` — homepage JS gzip budget
- `check:runtime` — production runtime smoke test against `scripts/serve-dist.mjs`
- `check:a11y` — axe accessibility checks against the prerendered routes

`npm run ci` runs lint, build, and all checks. Regenerate Open Graph cards with
`npm run og`. Use `npm run serve:dist` to serve `dist/` locally with Cloudflare-like
clean-URL, redirect, and 404 behavior.

## Deployment

Hosted on Cloudflare Workers static assets with no Worker script:

- `wrangler.jsonc` points `assets.directory` at `./dist` with
  `html_handling: "auto-trailing-slash"` (clean URLs resolve to each prerendered
  `.html` file) and `not_found_handling: "404-page"` (unknown paths return
  `dist/404.html` with a 404 status)
- `public/_redirects` (copied to `dist/_redirects`) permanently redirects legacy
  `.html` paths, `/index.html`, and `/home` to canonical clean URLs. There is no
  catch-all redirect, so static assets are never shadowed
- `public/_headers` (copied to `dist/_headers`) sets security headers including a
  strict CSP (`script-src 'self'` plus Cloudflare's Web Analytics beacon host),
  revalidation caching for prerendered HTML, and immutable caching for hashed
  `/assets/*`

Build and deploy with Wrangler:

```bash
npm run build
npx wrangler deploy
```

The deployment target is configured in `wrangler.jsonc`; no Worker script is
required.

## SEO

- Static, per-route prerendering — titles, descriptions, canonicals, Open Graph,
  Twitter Cards, and JSON-LD are present in the initial HTML response
- One head-tag builder (`src/Components/seoHead.js`) used by both the prerenderer
  and client-side navigation, so tags are updated in place instead of duplicated
- Structured data: `Person` + `WebSite` site-wide; `ProfilePage` + `CreativeWork` /
  `SoftwareSourceCode` entries (home), `CollectionPage` (projects),
  `SoftwareApplication` / `SoftwareSourceCode` and `BreadcrumbList` on project pages
- `Person.sameAs` lists GitHub, LinkedIn, Medium, Dev.to, and X
- Canonical origin is `https://samratparajuli.com`
- `robots.txt`, generated `sitemap.xml`, and `llms.txt`
- Generated 1200×630 Open Graph images and compact PNG/ICO favicons
- Google Search Console verified

## License

MIT
