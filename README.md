# FixIT Consul-Tech website (Next.js)

The homepage and four service pages, built from the "FixIT Consul-Tech — Homepage Remaster" Claude Design canvas. Copy, styles, images and motion match the design.

| Route | Page |
|---|---|
| `/` | Homepage |
| `/services/bookkeeping-reporting` | Bookkeeping & Reporting |
| `/services/cfo-advisory` | CFO & Advisory |
| `/services/tax-preparation-filing` | Tax Preparation & Filing |
| `/services/systems-cloud-setup` | Systems & Cloud Setup |
| `/api/consultation` | POST endpoint for the consultation forms |

Every page is prerendered as static HTML. Only the API route runs on the server.

## Run

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Requires Node 20+.

## Test

```bash
npm run build
npx playwright test          # starts `next start` on port 3100 by itself
```

`tests/site.spec.ts` runs at **1440×900** and **390×844**. It checks:

- axe-core with the WCAG 2.0/2.1/2.2 A + AA rules on all five pages
- exactly one `<h1>` per page, and no horizontal scroll at 390, 1440 and 320
- keyboard: skip link, services mega menu (Enter / Escape), FAQ (Enter / Space, one panel open at a time), and the modal (focus moves into the form, Escape closes it, focus returns to the button that opened it)
- the mobile drawer, Pause motion, reduced motion, the CFO scenario pills, and `/api/consultation` validation

By default the tests use your installed Google Chrome (`channel: "chrome"`). To use Playwright's own Chromium, run `npx playwright install chromium` and then `PW_CHANNEL= npx playwright test`.

Screenshots for `docs/compare/`: run `npm start` in one terminal, then `npm run shots` in another. Set `BASE_URL` if the server is not on port 3000.

## Deploy

The app is standard Next.js 16 with no special adapters.

- **Vercel:** import the repo and deploy. No settings are needed.
- **Any Node host:** `npm ci && npm run build && npm start` (set `PORT`).

Set the environment variables below on the host.

## Connect the consultation form

Every "Schedule a free consultation" / "Schedule a call" form sends this to `POST /api/consultation` (`app/api/consultation/route.ts`):

```json
{ "name": "", "company": "", "size": "", "turnover": "", "email": "", "phone": "", "website": "", "source": "/services/cfo-advisory" }
```

`source` is the page the request came from. The route checks that the required fields are present and the email is valid. Then:

- if **`CONSULTATION_WEBHOOK_URL`** is set, it POSTs the cleaned JSON plus `receivedAt` to that URL. That can be a Zapier/Make hook, a Slack incoming webhook, or a HubSpot/Pipedrive endpoint. If the webhook fails, the route returns 502 and the visitor sees an error with the phone number.
- if it is not set, it logs a one-line note on the server and returns `{ ok: true }`. Use this for local development only.

To send to a CRM API directly instead, replace the `fetch(hook, …)` block in `route.ts`. Keep the 200/4xx/5xx responses, because the modal relies on them.

## Connect the newsletter form

The footer newsletter form (`components/fixit/sections/Footer.tsx`) only shows the "You’re subscribed" state for now. It does not send anything yet. To connect it:

1. Add `app/api/newsletter/route.ts` that takes `{ email }` and forwards it to your provider (Mailchimp, ConvertKit, Beehiiv, …), using a server-side API key in an env var.
2. In the form's `onSubmit`, `await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) })`, and call `setNl(true)` only when `res.ok`.

## Structure

```
app/
  layout.tsx              fonts (next/font: Inter 400–700, Inter Tight 500–700), MotionProvider, viewport
  globals.css             homepage stylesheet, ported 1:1 from Main.dc.html
  page.tsx                homepage
  services/layout.tsx     loads services.css
  services/services.css   service-page stylesheet, ported 1:1 from Service-*.dc.html
  services/*/page.tsx     the four service routes (metadata + <ServicePage k=…/>)
  api/consultation/       form endpoint
components/fixit/         homepage: FixitHome (root, global motion), sections/*, Overlays (modal + white drawer), data.ts
components/services/      ServicePage.tsx (shared template + the four hero panels), data.ts (all service copy)
lib/
  motion.tsx              MotionProvider / useMotionPaused (site-wide Pause motion), useReducedMotion
  hooks.ts                useInterval, useTween, useScrollProgress, useInView, useCountUp
  consultation.ts         client helper that posts the modal form
tests/site.spec.ts        Playwright + axe
scripts/screenshots.mjs   docs/compare captures
PLACEHOLDERS.md           every unconfirmed item in the copy
```

### Motion notes

- Only `transform`, `opacity`, `clip-path`, `stroke-dashoffset` and colours are animated. Scroll and pointer handlers are rAF-throttled, and every listener and interval is cleaned up on unmount.
- Scroll reveals only hide elements that start more than 1.12 viewport heights below the fold, so content is never hidden by default.
- **Pause motion** is global: pausing on one page carries over when you navigate to another.
- **prefers-reduced-motion** turns off the loops, parallax and magnetic buttons, and makes tweens instant.
- Fixed overlays (modal, drawer) are rendered outside the container-query element, so `position: fixed` stays relative to the viewport.
- Breakpoints are container queries at 1100px and 640px.
