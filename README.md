# Focus Group Limited — Website

Corporate website for **Focus Group Limited**, an end-to-end ICT group in Nigeria:
five specialist businesses (InfraFocus, SoftFocus, SmartFocus, ConnectFocus,
SoftSolutions Concept) under one ISO 9001:2015 quality system.

- **Live:** https://focus-group-gamma.vercel.app
- **Repo:** https://github.com/GozyLeonardo/focus-group
- **Production domain (client):** focusgroupng.net

## Folder map

| Path | What it holds |
|---|---|
| `app/` | The website. Next.js 16 App Router + React 19 + TypeScript + Tailwind v4. |
| `app/src/app/` | Routes. One folder per page, plus `api/` for the two JSON endpoints. |
| `app/src/components/` | Shared UI: header, footer, hero and page sections, FAQ list, business filter, motion helpers, preloaders, theme toggle. |
| `app/src/data/site.ts` | **Single source of truth** for copy: businesses, services, offices, proof points, contact details. Edit content here, not in components. |
| `app/public/` | Files served as-is: logo, CEO portrait, the group introduction film and its poster, business logos. |
| `design/` | Original brand artwork (logos, portraits, patterns). Source files only — never served. See `design/README.md`. |
| `docs/` | Client-facing and project documents, e.g. the proposal letter. |

## Getting started

```bash
cd app
npm install
npm run dev      # http://localhost:3000
```

Node **>= 20.9** is required by Next 16.

```bash
npm run build    # production build
npm start        # serve the production build
```

## Deploying

```bash
cd app
vercel deploy --prod --yes --scope gozy-leonardos-projects
```

The production alias is `focus-group-gamma.vercel.app`. Contact-form email is optional:
without `RESEND_API_KEY` the form hands the visitor a prefilled `mailto:` instead of
pretending to send. See `app/README.md` for environment variables and route details.

## Editing content

Almost all text lives in `app/src/data/site.ts`. Changing a business description,
office address, phone number or proof point there updates the header, cards, footer,
business pages and structured data in one edit.

## Conventions

- British spelling in copy ("organisations", "recognised", "specialist").
- Light and dark themes are both first-class. New UI must be checked in both.
- Nothing may stay invisible if JavaScript fails — reveals are CSS-safe and resolve on scroll.
- Photography goes in `app/public/`; its original belongs in `design/photography/`.
