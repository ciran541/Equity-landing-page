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

Next.js 15 (App Router) · TypeScript · Tailwind · next/font · next/image · react-icons.
No animation or scroll libraries: motion is CSS, and the FAQ is native `<details>`.

## Structure

```
src/
  app/            layout, page, globals, icon, /api/enquiry
  components/
    layout/       SiteHeader, SiteFooter, StickyBar (phones only)
    providers/    EnquiryProvider (shared form state), MetaPixel
    scenes/       one component per section, plus EnquiryForm and Tower
    ui/           Field, NumberField, ValueSlider, WhatsAppLink
  data/           banks, reviews, uses, steps, FAQs, company facts
  lib/            equity (domain math), leads, track, attribution, format, cn
```

Lists and company facts live in `src/data/*`; headings sit in their section component.
The brand system is `tailwind.config.ts`.

## Running order

1. **Hero + form**: headline, Dexter, first question. On screen without scrolling on a phone.
2. **Banks**: who pays TLC, and the panel.
3. **The building**: 100 windows, each 1% of the home's value. Lit windows are the cash.
4. **What people use it for**, next to when TLC would advise against it.
5. **Reviews**: real Google reviews, verbatim.
6. **What happens next**, with timings.
7. **FAQ**
8. **The form again.**

### How the form works

Property type (one tap), rough figures, then the estimate with the contact fields under
it. The estimate comes *before* we ask for a phone number. Both forms and the building
share their answers through `EnquiryProvider`, so nobody types a number twice. HDB owners
are told straight away that they aren't eligible and offered a WhatsApp chat instead.
Email is optional.

## Meta ads

- **Pixel**: set `NEXT_PUBLIC_META_PIXEL_ID` and rebuild. Blank means no pixel loads.
- **Events** (`src/lib/track.ts`): `PageView`; `EstimateViewed` (custom, for retargeting);
  `Contact` on a WhatsApp click; `Lead` only after the enquiry is delivered. Optimise
  campaigns for `Lead`. Property values and contact details are never sent to Meta.
- **Which ad a lead came from**: put this in the ad's URL parameters, and it arrives on the
  lead as "Ad Campaign":

  ```
  utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}
  ```

## Assets

**All imagery is TLC's own.** No stock photography.

```
public/images/
  brand/  tlc-logo-full.png (header), tlc-logo.png (old layout, unused),
          tlc-square.png, google-logo.svg,
          share.jpg            (1200x630 link preview)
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

Content never depends on motion: the building is lit by default, and only goes dark to
light up on scroll when motion is allowed. Tap targets are at least 44px, inputs use 16px
text so iOS doesn't zoom, and focus moves to the new heading when the form changes step.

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

1. **Meta pixel ID** in `NEXT_PUBLIC_META_PIXEL_ID`, then rebuild.
2. **Redeploy `apps-script/Code.gs`** as a new version, so the Sheet gets its "Ad Campaign"
   column. Until then leads still arrive in the Sheet, just without it.
3. **Confirm `INDICATIVE_RATE`** in `src/lib/equity.ts`. It drives the monthly repayment shown
   under the building.
4. **Third review**: restore the reviewer's name in `src/data/testimonials.ts`.
5. **Send one real test lead** through the deployed site and check Privyr and the Sheet.
