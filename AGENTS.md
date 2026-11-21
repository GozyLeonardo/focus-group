# Focus Group Limited — project instructions

Read before writing any copy, and before changing any page.

## Brand voice is law

`docs/brand-voice.md` is the single authority for every sentence on this site.
Re-read it before drafting copy. A line that fails it does not ship.

Summary of the non-negotiables:

- **Reader:** the technical buyer first. IT manager, infrastructure lead, security
  lead. Everyone else is secondary.
- **Opponent:** the vendor who disappears after commissioning. Argue against the
  behaviour, never against a named rival.
- **Voice model:** the institution. Weighty, established, unhurried. No urgency,
  no excitement, no exclamation marks.
- **Register:** plain, precise, no jargon. Short words. One idea per sentence.
- **Bans:** corporate filler (world-class, seamless, robust, innovative,
  solutions provider, leverage), hype, abstract benefit phrasing ("unlock",
  "empower"), attacks on named rivals, unverifiable claims.
- **Deletion test:** if removing a word changes nothing, remove it.

## Content rules

- All copy lives in `app/src/data/site.ts`. Components read from it. Never hard-code
  a phone number, address or claim into a component.
- Every claim must trace to a client document in `docs/` or `Foundational Documents/`.
  No invented certifications, awards, client names or statistics.
- British spelling: organisations, recognised, specialist, licence, programme.

## Site standards

- Light and dark are both first-class. Check both before declaring done.
- Mobile at 360, 390 and 414: no horizontal overflow, tap targets ≥ 40px.
- Nothing may stay invisible if JavaScript fails.
- Verify with `site-build` Phase 8 before shipping, on the production URL.

## Structure

```
app/                  the site (Next.js 16, Tailwind v4)
design/               source brand assets (logos, photography, brand)
docs/                 proposal letter, brand voice, client documents
Foundational Documents/   client profiles and source material
```
