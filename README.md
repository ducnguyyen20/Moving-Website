# Load Lounge — Website

Next.js (App Router) + TypeScript + Tailwind CSS rebuild of the Load Lounge quote flow,
recreating the Base44 app (https://load-lounge-flow.base44.app) as an owned, deployable codebase.

## What's built

- **Hero landing page** (`/`) — headline, trust badges, lead-capture "Get Instant Quote" form.
- **Quote wizard** (`/quote`) — 5 steps:
  1. Pickup / destination address, with a suburb autocomplete + validity check
  2. Property details (type + bathrooms)
  3. Auto-generated inventory list (editable) based on property type
  4. Estimate: price shown as `$XXX+`, crew size, truck size, duration, distance, plus a flat
     "+$35 per additional 15 min" overage line
  5. Confirmation placeholder (where booking/account creation plugs in next)

All pricing/inventory logic lives in `src/lib/pricing.ts` and `src/lib/inventory.ts` — plain,
readable functions, easy to tune as real job data comes in.

## What's intentionally stubbed (documented, not hidden)

- **Address validation** (`src/lib/suburbs.ts`) uses a local list of Melbourne suburbs so the
  flow works with zero API keys. Swap `searchSuburbs()` for the Google Places Autocomplete API
  (or Geoscape/Mapbox) for real street-level validation — the `AddressAutocomplete` component
  doesn't need to change, just the data source.
- **No database / auth / payments yet.** The wizard runs entirely in React state. Wiring up
  Supabase (DB + auth) and Stripe (deposits) is the natural next step once there's traffic to
  justify it.
- **No AI photo-based inventory scan.** Item lists are rules-based off property type, matching
  what's actually in the original screens. A vision-model estimator is a good v2, not a v1
  requirement.

## Running locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
```

## Deploying

Any static/Node host that supports Next.js works (Vercel, Netlify, Cloudflare Pages). No
environment variables are required for the current stubbed version.
