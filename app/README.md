# Focus Group Limited — Remake

Futuristic Next.js 16 remake of focusgroupng.net. Same content, tightened.

## Structure
- `src/app/` — App Router: `/`, `/about`, `/careers`, `/contact`, `/faq`, `/clients`, `/client-support`, `/solutions`, `/businesses/[slug]`, `/services/[slug]`
- `src/components/` — `Preloader` (logo + progress), `Header`, `Footer`, `Sections` (Hero, Why, Businesses, Services, FAQ, Contact)
- `src/data/site.ts` — single source of truth: businesses, services, stats, offices, QMS, FAQs
- `public/logo.png` — extracted from focusgroupng.net (`../graphics/focusgroup-logo-web.png`)

## Design
- Fonts: Inter Tight (headings) / Inter (UI)
- Colors: `#010ed0` blue, `#0a0d31` navy, `#da251d` red, `#00a651` green award
- Futuristic: dark hero + grid-bg, glass cards, glow, glass FAQ, marquee/float animations

## Run
```bash
npm install
npm run dev   # http://localhost:3000
npm run build
```
