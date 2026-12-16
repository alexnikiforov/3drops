# antislop audit 001 · follow-up · 2026-12-16

Direction: `DESIGN.md` (editorial memo, ENERGY 2 / RHYTHM 3 / MOTION 1).

## Findings

| # | Finding | Status | Evidence |
|---|---|---|---|
| 1 | Em dashes | PASS | `grep "—" src` → 0; `document.body.innerText.includes('—')` false on `/` and `/book` |
| 2 | Auto "slot open" month | PASS | `site.slotMonth` set by hand (`'January'`), `null` hides the line |
| 3 | `animate-ping` pulse | PASS | removed; static dot |
| 4 | Glowing flow dots | PASS | `.flow-dot` and keyframes deleted; solid / broken connectors |
| 5 | Unverified numbers | PASS | owner confirmed all figures and awards |
| 6 | Decorative arrows in buttons | PASS | only "↗" (LinkedIn), "← Back to site", and "0→1" / ".NET → AWS" in content |
| 7 | Default fonts | PASS | Newsreader / IBM Plex Sans / IBM Plex Mono loaded (`document.fonts`) |
| 8 | Mono uppercase eyebrows | PASS | `§0N` marks, sentence case; `.eyebrow` removed |
| 9 | Radial blue orb | PASS | removed from hero and OG card |
| 10 | Decorative shadows | PASS | only the modal has a shadow |
| 11 | Pills / mixed radii | PASS | 0 / 2 / 6 / 10px scale; `rounded-full` only on status dot, spinner, avatars |
| 12 | Toggle icons and nested boxes | PASS | stage number + title + state line |
| 13 | Left stripes on risks/outcomes | PASS | inline × / ✓ |
| 14 | Same card grid in every section | PASS | spread, rate card, newspaper columns, 2×2 list, accordion |
| 15 | Boxed credibility strip | PASS | four columns between vertical rules |
| 16 | Buzzwords, repeated "Zero" | PASS | copy edited in `src/data/site.ts` |
| 17 | No identity motif | PASS | § marks, ink rules, serif numerals across `/` and `/book` |
| 18 | Initials avatars in hero | PASS | `photoOnly`: hidden until photos exist |

## Delivery gate

- Build: `astro build` complete; `npm run check` 0 errors.
- Lighthouse (local preview, measured):
  - `/` mobile: 100 / 100 / 100 / 100 (LCP 752 ms, CLS 0.000)
  - `/` desktop: 100 / 100 / 100 / 100
  - `/book` mobile: 100 / 100 / 100 / 100
  - `/book` desktop: 100 / 100 / 100 / 100
  - Accessibility on `/` was 96 on the first run (placeholder initials contrast), fixed and re-measured at 100.
- Widths: 360 and 1440 have no horizontal overflow (`scrollWidth === clientWidth`); 1000 checked visually.
- Click-through (R-35):
  - Before/after toggle: `aria-pressed` switches, live region text updates.
  - Case modal: opens, Esc closes, focus returns to "Read the case".
  - FAQ: `<details name="faq">` opens one at a time.
  - Mobile menu: `aria-expanded` true → false.
  - Anchors `#main`, `#sprints` resolve; nav links point at `/#…` sections.
  - Tier CTAs: `/book?tier=01|02|03`; `/book?tier=01` shows the tier note.
  - Cal.com iframe present on `/book`.
- OG card regenerated (`public/og.png`).

## Still open (owner)

- Portrait photos: `public/img/team/oleksandr.jpg`, `andriy.jpg`.
- Cal.com: booking questions `company`, `objective`, `budget`; collective event; 25 vs 30 min wording.
- Resend / Slack / Telegram keys and Cal webhook secret.
