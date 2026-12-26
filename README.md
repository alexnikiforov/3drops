# 3drops.agency

Marketing site for 3drops — principal-led, fixed-scope product & engineering sprints for regulated B2B.

Astro 7 + Tailwind CSS 4, React islands only for the before/after toggle and case-study modal. FAQ is native `<details>`. Hosted on Cloudflare Pages (static + Pages Functions).

## Commands

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # → dist/
npm run preview
npm run check        # astro check + Functions typecheck
npm run og           # regenerate public/og.png from /og-card (needs `npm run preview` running)
npm run portraits    # assets/portraits/<id>.* → public/img/team/<id>.jpg (6:7, toned)
npm run icons        # favicon.svg, favicon-32, apple-touch-icon, icon-512 from the logo mark
npm run pages:dev    # build output + Functions locally via wrangler
npm run deploy       # build + wrangler pages deploy
```

## Where things live

| What | File |
| --- | --- |
| All copy, prices, people, cases, FAQ | `src/data/site.ts` |
| Home (`/`) | `src/pages/index.astro` |
| Qualification & booking (`/book`) | `src/pages/book.astro` |
| Before/after toggle | `src/components/react/ProcessToggle.tsx` |
| Case-study modal | `src/components/react/CaseStudies.tsx` |
| JSON-LD (Organization, Person, Service, FAQPage) | `src/lib/schema.ts` |
| `/llms.txt`, `/robots.txt`, `/sitemap.xml` | `src/pages/*.ts` (generated from `site.ts`) |
| Design tokens | `src/styles/global.css` (`@theme`) |
| Booking webhook → email / Slack / Telegram | `functions/api/cal-webhook.ts` |
| Contact endpoint (Resend) | `functions/api/contact.ts` |

The availability line ("1 sprint slot open in February") is set by hand in `site.ts`: `bookedMonth` (optional), `slotMonth`, `slotsOpen`, and `slotMonthKey` (`YYYY-MM`), which makes the month a link to `/book?month=…` that opens the calendar on that month. Set `slotMonth` to `null` to hide the line.

## Before launch

1. **Portraits.** Source photos live in `assets/portraits/` (`oleksandr.*`, `andriy.*`). `npm run portraits` crops them to 6:7 and tones them to the palette; per-photo framing is in `scripts/portraits.mjs`. Replace Andriy's 200×200 source with a better photo when available.
2. **Cal.com.** Create a *collective* event (both principals as hosts) at `cal.com/3drops/30min`, or change `site.calLink`. Booking questions (the identifiers must match exactly):
   - `email` (built-in), `company`: "Company URL" (short text, required)
   - `objective`: "Primary objective" (select, required): Legacy Modernization / AI Workflow Integration / 0→1 Regulated MVP / Advisory
   - `budget`: "Estimated budget range" (select, required): Under A$15k / A$15k to A$40k / A$40k to A$80k / A$80k+ (must match `budgets` in `site.ts`)
   - Optional: under Advanced, require a work email (block free email domains).
   - `/book?tier=01|02|03` pre-fills `objective` and `notes`.
3. **Webhook.** In Cal.com → Settings → Developer → Webhooks, add `https://3drops.agency/api/cal-webhook`, trigger *Booking Created*, with a secret, and set `CAL_WEBHOOK_SECRET` to the same value.
4. **Env vars** (Cloudflare Pages → Settings → Variables): see `.env.example`. Resend needs a verified sending domain for `NOTIFY_FROM`.
5. **Analytics.** Umami Cloud, website ID in `site.umamiWebsiteId` (set to `null` to disable). Custom events show up under Events: `CTA Click` (prop `cta`), `Case Open`, `Booking View`, `Booking Completed` (prop `tier`).
6. **Email.** Make sure `hello@3drops.agency` exists.

## Deploy (Cloudflare Pages)

Connect the repo: build command `npm run build`, output `dist`, Node 22+. The custom domain comes from `public/CNAME`/Pages settings. `public/_headers` sets security and cache headers.
