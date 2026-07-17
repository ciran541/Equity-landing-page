# The Loan Connection — Home Equity Landing Page

A mobile-first, conversion-focused landing page for TLC's home equity loan offering,
built for **Meta ads traffic**. The form is the first thing on the page; everything
below it exists to close the visitor who wants proof before acting.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind · GSAP + ScrollTrigger · Lenis ·
Framer Motion · next/font · next/image · react-icons.

GSAP drives scroll-linked motion (mask reveals, the timeline rail). Framer Motion
drives the two state-driven transitions (reviews carousel, FAQ accordion). Lenis
provides smooth scroll, driven from GSAP's ticker so the two share one clock.

## Structure

```
src/
  app/            layout, page, globals, icon, /api/enquiry
  components/
    layout/       SiteHeader, SiteFooter
    providers/    SmoothScrollProvider (Lenis + ScrollTrigger)
    scenes/       one component per scene, in page order
    ui/           Field, Eyebrow, Reveal/MaskLines, ValueSlider, Button
  data/           all copy and content — no strings live in components
  hooks/          useGsapScope, useCountUp, usePrefersReducedMotion
  lib/            equity (domain math), format, cn
```

Content is fully separated from UI: to change copy, reviews, bank logos or figures,
edit `src/data/*`. To change the brand system, edit `tailwind.config.ts`.

## Running order

1. **Hero + form** — headline, Google rating, then the form. Above the fold.
2. **Bank panel** — the real bank logos TLC supplied.
3. **Why homeowners unlock** — objectives, not features.
4. **Equity calculator** — live figure, no gate.
5. **How it works** — timeline whose rail draws with scroll.
6. **Why TLC** — authority in prose.
7. **Reviews** — real Google reviews, verbatim, beside Dexter Sim.
8. **FAQ** — minimal accordion.
9. **Final CTA** — the same form again.

### Why the form is duplicated, not linked

`EnquiryForm` is instanced twice (hero and final CTA) and takes an `id` so the two
never collide. Sending a visitor who has just finished reading back up nine sections
is friction at exactly the moment intent peaks.

### Why step 1 asks for no personal details

Step 1 is property only; contact details come at step 2, once there is sunk effort to
protect. Step 1 is capped at three fields so the whole step — including the Continue
button — fits above the fold on a 390×844 phone. Adding a fourth field pushes the
button off-screen; this was measured, not guessed.

## Assets

**All imagery is TLC's own.** No stock photography.

```
public/images/
  brand/  tlc-logo.png, tlc-square.png, google-logo.svg,
          dexter-sim.webp      (full-length cut-out, transparent)
          dexter-avatar.webp   (head-and-shoulders crop, generated from the above)
  banks/  dbs, ocbc, cimb, hsbc, citibank, boc, maybank,
          hong-leong-finance, rhb  (.svg)
```

`dexter-avatar.webp` exists because a circular avatar cropped from the full-length
cut-out lands on his chest. It was generated with sharp:

```bash
node -e "require('sharp')('public/images/brand/dexter-sim.webp')
  .extract({left:260,top:0,width:620,height:620}).resize(320,320)
  .webp({quality:88}).toFile('public/images/brand/dexter-avatar.webp')"
```

Bank logos are SVG and bypass the image optimizer entirely (next/image passes SVG
through; `/_next/image` returns 400 for it). They are therefore loaded **eagerly** —
lazy-loading buys nothing and the duplicated half of the marquee track would flash
gaps as it scrolled in.

Replacing an image in place requires clearing `.next/cache/images`, or the optimizer
serves the previous version from cache under the unchanged path.

## Domain notes

The model in `src/lib/equity.ts` reflects the real product:

- **75% LTV** borrowing base for private residential property.
- **CPF is subtracted**, including accrued interest — it must be refunded on a
  cash-out, so a figure that ignores it is flatteringly wrong.
- **HDB flats are ineligible.** A hard rule, so the calculator surfaces it rather
  than quietly returning a number.
- Equity term loan proceeds **cannot** fund another Singapore residential property.

## Motion & accessibility

Every animation is additive: content ships visible and GSAP only hides it if motion
is permitted, so no-JS and reduced-motion visitors never meet a stranded element.
`usePrefersReducedMotion` reads the preference **synchronously on first render** —
deferring it to an effect caused timelines to build and revert, and
`gsap.context().revert()` does not restore text a timeline set imperatively. The bank
marquee stops entirely under reduced motion and becomes a plain wrap.

Every interactive target is ≥44px. The reviews dots are 6px of visual inside a 44px
button; the calculator sliders use a 44px track and thumb.

Verified at 390×844 and 1440×900, with reduced motion emulated: no horizontal
overflow, no console errors, no failed requests, no undersized tap targets.

## Lead delivery

A submitted enquiry fans out from `/api/enquiry` to two places, via
`src/lib/leads.ts`:

| Destination | What it is | Configured by |
| --- | --- | --- |
| **Privyr** | the CRM the advisor works from | `PRIVYR_WEBHOOK_URL` |
| **Google Sheet** | the durable record | `SHEETS_WEBAPP_URL` + `SHEETS_SHARED_SECRET` |

Both are called **server-side**: it keeps the URLs (which are credentials) out of
the browser, and sidesteps the CORS preflight that Apps Script handles poorly.

Delivery uses `allSettled`, so the two are independent — if the Sheet is down the
lead still reaches the CRM, and vice versa. Only when **every** configured
destination fails does the visitor get an error (502) instead of a thank-you; in
that case the full lead is written to the server log as `LEAD NOT DELIVERED` so it
can be recovered. Each call has an 8s deadline, so a hanging third party can't hold
the visitor's request open. Delivery is awaited, not fired-and-forgotten: on
serverless the function can be frozen the instant the response returns, which would
kill an in-flight webhook silently.

The advisor also gets an **indicative equity figure** computed server-side and
attached to the lead, so it lands in the CRM already worked out. CPF is unknown at
form time, so it is the ceiling and is labelled "before CPF".

### Privyr

The supplied URL is the *generic webhook* form — it carries its own credentials in
the path, so it needs no `X-TOKEN` header (that belongs to Privyr's other,
token-authenticated endpoint). The body follows Privyr's documented lead schema:
recognised fields (`name`, `email`, `phone`, `lead_source`) at the top level, and
everything else under `other_fields`, which is what renders as additional detail on
the client record.

### Google Sheet

Deploy `apps-script/Code.gs` — full setup steps are in the file's header comment.
In short: paste into the Sheet's Apps Script editor, set a `SHARED_SECRET` script
property, deploy as a Web App (*Execute as: Me*, *Who has access: Anyone*), and put
the `/exec` URL in `SHEETS_WEBAPP_URL`.

"Anyone" access is required because the site's server calls it anonymously — the
shared secret is what actually protects the endpoint, so don't skip it. The script
creates the header row and sheet on first write, uses `LockService` so simultaneous
submissions can't overwrite each other, and stores the phone as text so Sheets
doesn't read `+6591234567` as a formula.

> After editing the script you must **Deploy → Manage deployments → Edit → Version:
> New version**. Saving alone does not update the live `/exec` URL.

## Before launch

1. **Deploy the Apps Script** and fill in `SHEETS_WEBAPP_URL` /
   `SHEETS_SHARED_SECRET` in `.env.local`. Until then leads go to Privyr only —
   the Sheet is skipped, not failed.
2. **Meta pixel** — not installed. Add the pixel plus a `Lead` event on the step-2
   success branch in `EnquiryForm`.
3. **Remaining unverified copy** in `src/data/site.ts` — contact details are now
   real, but `legalName` (used in the copyright line) and `hours` are still my
   assumptions, and `homeownersAssisted` ("4,000+") is indicative. Confirm all
   three.
4. **Figures** — `INDICATIVE_RATE` in `src/lib/equity.ts` drives the calculator's
   repayment estimate; confirm it against the current panel.
5. **Third review** — the third Google review in `src/data/testimonials.ts` was
   truncated in the source file and is attributed to "Verified Google review".
   Restore the reviewer's name.
6. **Send one real test lead** through the deployed site and confirm it appears in
   both Privyr and the Sheet. The integration was verified against a local mock
   rather than the live endpoints, to avoid planting test leads in the real CRM.
