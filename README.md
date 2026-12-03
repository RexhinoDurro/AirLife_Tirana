# AIR LIFE website

Next.js 16 site for AIR LIFE (Air Life Tirana), air conditioning and ventilation in Tirana: an
approved Mitsubishi Electric point of sale that also sells Hisense. Sale and installation, multi
split, VRF, design, service, repair and professional cleaning, and ventilation with P3 and spiral
ducts. Over 10 years on the market; new shop and showroom on Rruga Ndre Mjeda (ish parku i
autobusëve), Tirana, since April 2026. Albanian first (`/sq`), English second (`/en`). Same
structure as the Proklima v2 site. Read `docs/DESIGN.md` before changing anything.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Self-hosting: `docker compose up -d --build` (see `docker-compose.yml`, host port 3005).

## Before launch (TODO(client))

- Domain: `NEXT_PUBLIC_SITE_URL`. https://airlife.al is a placeholder until the client confirms it.
- Opening hours: the site shows Monday to Saturday, 08:00 to 20:00 (from the old Google listing).
- Email: hidden (`site.contact.email` is null). Two different addresses appear in old posts and
  an old site; see FACTS.md. Also confirm the owner's name.
- Current warranty terms per brand and model (the site only says it depends on the brand and model).
- Logo: which one is current (2026 wind-swirl wordmark or the old house icon), and the original file.
- An exterior photo of the new Ndre Mjeda shop (the site has one interior photo of the showroom).
- `public/og.jpg` (the social sharing image) still needs an AIR LIFE version.
- Quote form delivery: set `LEAD_WEBHOOK_URL`. Without it production asks visitors to call or
  use WhatsApp.
- NIPT, postal code, the registered company name, towns outside Tirana.
- Claim the Google Maps listing: it still shows the old shop address and one rating without text.

## Content

- Business facts: `src/content/site.ts` (sources: `/home/claude/airlife/FACTS.md`)
- Services (six pages): `src/content/services.ts`
- Brands and products: `src/content/brands.ts`, `src/content/products.ts`
- Copy: `src/i18n/dictionaries/sq.ts` and `en.ts`
- Own photos, projects (Instagram reels and one photo post) and stock video sources: `src/content/media.ts`
