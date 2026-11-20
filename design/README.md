# Design assets — Focus Group Limited

Source artwork for the Focus Group brand, extracted from https://www.focusgroupng.net/ on 2026-11-07.

**These are the originals.** Nothing here is served directly. The files the website
actually loads live in `../app/public/`, and are listed under *Served copies* below.

```
design/
├── logos/          group + business logos
├── photography/    portraits and office photography
└── brand/          patterns and brand furniture
```

## Logos

| File | Size | Source | Served copy |
|---|---|---|---|
| `logos/focusgroup-logo-web.png` | 347×80 | `mail.infrafocus.ng/wp-content/uploads/2023/07/focusgroup-logo-web.png` | `app/public/logo.png` |
| `logos/logo-transparent.png` | 512×512 | `mail.infrafocus.ng/wp-content/uploads/2024/02/cropped-focus_group-removebg-e1707129963670.png` | not currently used |
| `logos/logo-infrafocus.png` | — | `focusgroupng.net/wp-content/uploads/2023/03/if-logo.png` | `app/public/brands/infrafocus.png` |
| `logos/logo-softfocus.png` | — | `focusgroupng.net/wp-content/uploads/2023/03/sf-logo.png` | `app/public/brands/softfocus.png` |
| `logos/logo-smartfocus.png` | — | `focusgroupng.net/wp-content/uploads/2023/11/smartfocus.png` | `app/public/brands/smartfocus.png` |
| `logos/logo-connectfocus.png` | — | `focusgroupng.net/wp-content/uploads/2023/03/cf-logo.png` | `app/public/brands/connectfocus.png` |
| `logos/logo-softsolutions.png` | — | `focusgroupng.net/wp-content/uploads/2023/03/ss-logo.png` | `app/public/brands/softsolutions.png` |

Every business logo is drawn on a white tile in the UI (`.logo-surface`), because the
artwork assumes a white background — including in dark theme.

## Photography

| File | Size | Source | Served copy |
|---|---|---|---|
| `photography/ceo-oladipo-raji.jpg` | 2048×2560 | `focusgroupng.net/wp-content/uploads/2024/01/IMG_2035-1-scaled.jpg` | `app/public/ceo.jpg` |

The home hero is a film, not a photograph: `app/public/focus-group-intro.mp4` is the
client's own group introduction, taken from
`focusgroupng.net/wp-content/uploads/2023/07/Welcome-to-Focus-Group.mp4` and re-encoded
for the web (960×540, silent, faststart). The poster frame in `app/public/` is cut from
the film itself.

## Brand furniture

| File | Size | Notes |
|---|---|---|
| `brand/mapbg.png` | 1241×485 | Nigeria coverage map. Not used in the current build — it is near-invisible as a background at UI scale. |
| `brand/fg-assets.png` | 3085×26 | Group brand stripe. Not used in the current build. |

## Rules

- Do not edit files in `app/public/` as if they were originals. Update the source here,
  then copy over.
- Keep filenames lowercase and hyphenated.
- Anything added here should be added to a table above, with its source and served copy.
