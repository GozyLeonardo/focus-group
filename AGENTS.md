# Focus Group Limited — project instructions

Read before writing any copy, and before changing any page.

## Brand voice is law

`docs/brand-voice.md` is the single authority for every sentence on this site.
It is the company's voice, taken from its own profile documents — not a style
imposed on the company. Re-read it before drafting copy.

Summary of the non-negotiables:

- **Reader:** the technical buyer and the executive buyer, together. Technical
  fact first, plain consequence right after it.
- **Person:** "we" and "our" for Focus Group. The five businesses are named arms
  of one body — never "they".
- **Register:** technical, with a plain summary. Depth for the engineer, a plain
  line for the decision-maker. Never jargon without a plain line.
- **Feel:** confident, warm, proud of local roots, formal, unhurried.
- **Never:** hype, abstract promises, naming rivals, filler, unverifiable claims.

## Content rules

- All copy lives in `app/src/data/site.ts`. Components read from it.
- Copy is drawn from `Foundational Documents/` — the company's own words. Keep
  the meaning; keep first person.
- **Client names are confidential.** No client or customer is named on the site
  without written permission. The OEM manufacturer partners are fine to name.
- No invented certifications, awards, statistics or client references.
- British spelling: organisations, recognised, specialist, licence, programme.

## Site standards

- Light and dark are both first-class. Check both before declaring done.
- Mobile at 360, 390 and 414: no horizontal overflow, tap targets ≥ 40px.
- Nothing may stay invisible if JavaScript fails.
- Verify with `site-build` Phase 8 before shipping, on the production URL.

## Structure

```
app/                      the site (Next.js 16, Tailwind v4)
design/                   source brand assets (logos, photography, brand)
docs/                     proposal letter, brand voice, client documents
Foundational Documents/   client profiles and source material
```
