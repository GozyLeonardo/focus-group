# Focus Group Limited — Website Remake

A dynamic (server-rendered on every request) rebuild of `focusgroupng.net` using the client's own brand assets.

**Live:** https://focus-group-gamma.vercel.app
**Repo:** https://github.com/GozyLeonardo/focus-group

## Stack

- **Next.js 16.4.5** (App Router, Turbopack) — all routes `force-dynamic`
- **React 19.3**, **TypeScript**
- **Tailwind CSS v4** via `@tailwindcss/postcss` + `postcss.config.mjs`
- **framer-motion** for reveal / accordion / page-enter animation
- **Fonts:** Plus Jakarta Sans (display) + Inter (body) via `next/font`
- **Deploy:** Vercel project `focus-group` (team `gozy-leonardos-projects`)

## Routes

| Route | Purpose |
|---|---|
| `/` | Home — hero, businesses, why, services, leadership, process, coverage, FAQ, CTA |
| `/about` | Company story, CEO, QMS policy |
| `/businesses` | Index of the five businesses |
| `/businesses/[slug]` | InfraFocus, SoftFocus, SmartFocus, ConnectFocus, SoftSolutions |
| `/services` | Index of the six services |
| `/services/[slug]` | Managed Services, Security, Infrastructure, Automation, Software, Bespoke |
| `/solutions` | Combined businesses + services |
| `/clients` | Award and partner positioning |
| `/careers` | Open roles |
| `/client-support` | Support routes + ticket form |
| `/contact` | Direct lines, offices, enquiry form |
| `/faq` | Accordion FAQ |
| `/api/status` | Live JSON status endpoint |
| `/api/contact` | Enquiry handler — sends via Resend when `RESEND_API_KEY` is set, otherwise returns a prefilled `mailto:` fallback |

## Contact form environment

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Optional. When set, enquiries are emailed directly. |
| `CONTACT_TO` | Optional. Recipient (defaults to `info@focusgroupng.com`). |
| `CONTACT_FROM` | Optional. Verified Resend sender. |

Without a key the form does not pretend to succeed — it hands the user a prefilled email so the enquiry still reaches the team.

## Brand assets

Originals live in `../design/` (see `../design/README.md`); the copies the site serves
live here in `public/`:

- `../design/logos/focusgroup-logo-web.png` → `public/logo.png` (header, footer, preloader, OG)
- `../design/photography/ceo-oladipo-raji.jpg` → `public/ceo.jpg` (Oladipo Raji portrait)
- `../design/logos/logo-{infrafocus,softfocus,smartfocus,connectfocus,softsolutions}.png` → `public/brands/`
- `public/focus-group-intro.mp4` — the client's group introduction film, re-encoded for the
  web (960×540, audio stripped, faststart, 1.4 MB down from 6 MB), with
  `public/focus-group-intro-poster.jpg` as its poster frame

## Design system

- Navy `#071033`, brand blue `#010ed0`, white, slate neutrals
- `.btn` / `.btn-primary` / `.btn-outline` / `.btn-onbrand`, `.card`, `.container-x`, `.eyebrow`
- Tokens in `globals.css` (`--bg`, `--surface`, `--ink`, `--muted`, `--border`, …) with a
  `.dark` layer that remaps the Tailwind utilities the site uses, so no component needs
  per-theme variants
- `.logo-surface` keeps logo tiles white in both themes (the artwork assumes white)
- Light / dark toggle in the header: system preference first, then `localStorage['fg-theme']`,
  applied before first paint by an inline script in `layout.tsx` (no flash)

## Animation

- Hero entrance is CSS (`.hero-rise-1..5`, `.hero-scale`) so it runs on first paint
- Scroll reveals (`Reveal` in `components/Motion.tsx`) use a rAF-throttled fold check
  against `getBoundingClientRect()` rather than `whileInView`, so content can never be
  stuck at `opacity: 0` if hydration is late or blocked. State is exposed as
  `data-reveal-state` for testing.
- Preloader is CSS-only: bar fill plus a 1.05s fade-out, impossible to get stuck
- `prefers-reduced-motion` collapses every animation and transition

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm start
```

## Notes

- Node **>= 20.9** is required by Next 16. The project's `node_modules` must be installed on the platform that runs the build (Windows vs WSL native binaries differ).
- `.env.local` (Vercel OIDC token) is gitignored.
