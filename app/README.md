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

All in `../graphics/` and copied to `public/`:

- `focusgroup-logo-web.png` → `public/logo.png` (header, footer, preloader, OG)
- `ceo.jpg` → `public/ceo.jpg` (Oladipo Raji portrait)
- `logo-{infrafocus,softfocus,smartfocus,connectfocus,softsolutions}.png` → `public/brands/`
- `mapbg.png`, `logo-transparent.png`

## Design system

- Navy `#071033`, brand blue `#010ed0`, white, slate neutrals
- `.btn` / `.btn-primary` / `.btn-outline`, `.card`, `.container-x`, `.eyebrow`
- Reveals animate once on scroll (`framer-motion` `whileInView`)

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
