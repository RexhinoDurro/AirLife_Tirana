# AIR LIFE: design system and build spec (v1, 3 Dec 2026)

Built on the Proklima v2 site (itself the Air Clima Ledio / Alpha Klima structure: same components,
grid and rules), with AIR LIFE's own facts, photos, logo and colours. Facts and sources:
/home/claude/airlife/FACTS.md and /home/claude/airlife/photos/MANIFEST.md. Read fully before
changing the site.

## 1. Brief

- **Who:** AIR LIFE (Air Life Tirana; Instagram @airlife.tirana, Facebook "Air Life"), air
  conditioning and ventilation in Tirana, over 10 years on the market ("10 vite në treg" in May
  2023). An approved Mitsubishi Electric point of sale ("Pikë shitje e aprovuar"), also selling
  Hisense (split, multi split, VRF). New shop and showroom on Rruga Ndre Mjeda, ish parku i
  autobusëve, since April 2026 (map pin 41.3257065, 19.7959976). Their sign: "Projektim · Montim ·
  Servis", "Monosplit · Multisplit · Pompë nxehtësie", "Sisteme kondicionimi & ventilimi".
- **For whom:** homeowners choosing a unit (Mitsubishi Electric wall units in four Kirigamine
  colours, floor consoles, multi split), people whose unit needs cleaning or a repair, and owners
  of offices, shops and restaurants who need VRF or ventilation.
- **Primary job:** a phone call or WhatsApp message (069 293 6464), or a visit to the showroom.
- **What only AIR LIFE can say:** "An approved Mitsubishi Electric point of sale for over 10 years,
  and the same team designs, installs, services and cleans." Proof: their Instagram photos and
  reels (Projects page), the showroom photo, the cleaning reel.
- **Their words (use as written):** "Puna jonë, përgjegjësia jonë, besimi juaj." (installation
  section, about story), "E thjeshtë. Pa fjalë të tepërta. Vetëm punë e mirë." (footer tagline),
  "Çdo instalim ka mbështetjen tonë 100%." (warranty answers, plates), "Pastrimi profesional i
  kondicionerit nuk është luks, është domosdoshmëri për shëndetin dhe faturën tuaj" (cleaning
  section and page), "Vijmë kur themi, përfundojmë kur themi" (installation), the install checks
  from their Sep 2026 post (insulated copper lines, protected and tested connections, a clean job).
- **Not claimed** (unverified or dated): "authorized distributor", warranty length (it depends on
  the brand and model), financing (Iute offers ended in 2024), prices and promos, staff count,
  email, NIPT, towns outside Tirana (one 2022 job at Gjiri i Lalëzit is mentioned once), heat
  pump models (heat pumps are only mentioned, no model names and no page), the older brands
  (Senio, Air Star, Nova clima, Clivet), the "80% of problems" statistic, review texts.

## Differences from the Proklima site

- **Six services**, one page each: `shitje-montim` (air conditioners, sale and installation),
  `multi-split`, `sisteme-vrf` (Hisense VRF with cassettes), `projektim` (design for homes and
  businesses), `servis-pastrim` (service, repair and professional cleaning) and `ventilim-kanale`
  (ventilation and ducting: P3 pre-insulated ducts, spiral ducts in restaurants). Chiller,
  underfloor heating and extraction-only pages are gone.
- **Hero:** AIR LIFE has one photo of the current shop, and it is landscape (1080x725). The three
  equal portrait panels stay: the showroom cropped on its display wall (`75% 50%`), two finished
  jobs (VRF cassettes in an open-plan space, a Mitsubishi Electric floor console), and a visible
  caption that says which is which. The same showroom photo opens the Showroom and Contact pages
  and the Visit block; there is no exterior photo of the new shop yet.
- **Old shop:** the 2023 shop photos show the earlier shop. One appears, last in the Showroom
  page gallery, with a visible caption saying it is the earlier shop and that they have been on
  Rruga Ndre Mjeda since April 2026. The old street name is never shown.
- **Home "Care"** became professional cleaning ("Pastrimi nuk është luks, është domosdoshmëri"),
  before summer and before winter, and links to the service and cleaning page. **"Year"** now
  marks the quieter months for cleaning, service or a new installation; it sits on the Services
  page and the service and cleaning page. The **Install** section uses their slogan as its title.
- **Unit types:** wall, console, cassette, multi split (new sketch: two rooms, one outdoor unit),
  VRF, ducts (new sketch: a duct under the ceiling with grilles, air out through the wall).
- **Products:** four cards: Mitsubishi Electric wall units (the series named in their posts),
  Mitsubishi Electric consoles and cassettes (MFZ-KT, MLZ-KP), Mitsubishi Electric MXZ multi split,
  Hisense split, multi split and VRF.
- **Projects:** seven reels and one photo post (the photo post has no play mark and reads "Open
  Instagram"). The Nov 2026 reel DfnLjRnxuSN was left out: its only frame is 300x528.
- **Nameplates** carry years on the market (10+), the Mitsubishi Electric approved point of sale,
  systems (VRF), the 100% support line and the hours (08–20, Monday to Saturday), not the rating.
- **Footer** adds Facebook next to Instagram.

## Open questions for the client

1. Domain: the site assumes https://airlife.al (`NEXT_PUBLIC_SITE_URL`, docker-compose).
2. Opening hours: the site shows Monday to Saturday 08:00–20:00 from the old Google listing.
3. Email address (two different ones in old material) and the owner's name.
4. Which logo is current (2026 wind-swirl wordmark or the old house icon), and original files.
5. "Approved point of sale" vs "authorized distributor" (2022 graphics say distributor).
6. Current warranty terms per brand, and whether financing is still offered.
7. Heat pump product line (Ecodan?), and whether Senio, Air Star, Nova clima or Clivet are still sold.
8. An exterior photo of the new Ndre Mjeda shop.
9. Towns and cities outside Tirana where they have worked.
10. NIPT, postal code, registered company name; claiming the Google listing (old address).

> Sections 2 onwards describe the inherited Alpha Klima / Air Clima Ledio / Proklima structure;
> where they mention those businesses' facts (24h, 5-year warranty, 52 reviews, Karl Gega,
> Proklima's three showroom walls, Ledio's colours), the brief and differences above win.
>
> **The "v2 design" section at the end is the current visual system.** It replaces the hero video
> (v5), the photo-band page openings (v7) and the scroll reveals (v6) described in between.

## 2. Concept: the unit on the wall

An indoor unit is a long, quiet, white shape on a wall. The site borrows that: a white page,
long horizontal media frames (21:9, the proportion of a wall unit) and calm space. The one bold
thing is the hero: the headline, then a wide unit-shaped video frame across the page.
Everything else is quiet. Do not add a second showpiece.

## 3. Hard rules

1. **Honesty:** only facts from the owner's Google listing, shop window, posts and reviews
   (see `src/content/site.ts`). No invented prices, specs, counts or customers. Mockups that show
   example content carry a visible "Shembull / Example" label.
2. **No coloured section backgrounds.** The page is white from top to bottom. Sections are
   separated by space and hairlines, never by a filled band. Colour lives in photos, video and
   the gold primary button.
3. **No glow, no gradient text, no glassmorphism, no purple, no emoji, no icon-in-a-square cards.**
   No uppercase eyebrow labels. Numbers only where the content is a real sequence (process).
4. **Stock video:** real footage, no people, no competitor brand visible (crop it out), muted,
   `playsinline`, with a visible pause control and a poster. Each file under 3 MB.
5. **All copy from the dictionaries** (`src/i18n/dictionaries/sq.ts` and `en.ts`). Albanian first,
   formal "ju".
6. **Tokens only** in components (section 4). No raw hex.
7. **Accessibility:** landmarks, headings in order, visible focus, AA contrast, keyboard,
   `prefers-reduced-motion` (videos show the poster), alt text on every photo.

## 4. Colour

| Token | Value | Role |
|---|---|---|
| `bg` | `#FFFFFF` | Page. Always. |
| `surface-2` | `#F2F4F8` | Input fills and media placeholders only. Never a section background. |
| `line` | `#E1E5EE` | Hairlines between sections and rows, card borders. |
| `ink` | `#111A33` | Text, the logo, the secondary (dark) button. The logo's navy (17.2:1). |
| `muted` | `#5A6274` | Secondary text. 6.1:1 on white. |
| `accent` (orange) | `#F39200` | The logo's sun and "LEDIO". Primary button (call), stars. Ink text on it (7.3:1). |
| `accent-ink` | `#A3530A` | Orange for small text on white (5.5:1). |

The logo's blue (`#2A78D6`) appears only in the logo's snowflake.

**Orange budget:** at most about 10% of a screen: the call button, the stars, the logo.

## 5. Typography

One family: **Archivo** variable (width 62 to 125, weight 100 to 900), self-hosted. The expanded
cut (width 112 to 125, weight 750 to 820) echoes the wide capitals of the logo. Body at width 100.
Same scale utilities as Direkt (`type-display`, `type-h1`, `type-h2`, `type-h3`, `type-lead`,
`type-small`). Sentence case everywhere.

## 6. Space, shape, depth

- `page-x` container (max 1280px), 12-column grid, text left-aligned.
- `section-y` (80 / 128px) and `section-y-sm` (56 / 88px). Hairline `border-t` between sections.
- Radius: 10px inputs and small media, 18px media and cards, pill buttons.
- Flat. Borders instead of shadows. One shadow (`shadow-float`) for the mobile contact bar and
  open menus.

## 7. Section structure (every section)

1. Headline that answers the visitor's question (`type-h2`)
2. One supporting sentence (`type-lead`, muted)
3. The content
4. One action

Title in columns 1 to 4 (sticky on desktop where the content is long), content in columns 6 to 12.

## 8. Imagery

- **Owner photos** (`public/photos`): shop front, window, showroom, installs. First choice.
- **Stock video** (`public/videos`, Pexels licence): dining room with ceiling cassette (hero),
  office with cassettes (business systems), outdoor unit fan (gas and repair), living rooms
  (multi-split), louvres opening (cleaning, Panasonic logo cropped out). Sources in
  `src/content/media.ts`.
- **Mockups:** none on this site (the Alpha Klima mockups were removed).

## 9. v2 changes (client review, 2 Dec 2026)

- **Every navigation link is its own page:** Services (+ one page per service), Products,
  Showroom, Reviews, Contact. No header link points to an anchor.
- **Every home section answers one customer question** and has a different layout for it:
  1. Hero: what and how fast (short headline on the video, call and WhatsApp)
  2. Brand strip: which brands (endless marquee of brand names and models; official logo
     files replace the names when the owner supplies them, `src/content/brands.ts`)
  3. Needs: where do I start (three entry cards on real photos, each opening a page)
  4. Why us: three reasons, each with real proof (a photo or a Google review)
  5. Product: the Mitsubishi LN finish picker
  6. Process: what happens after I call (four steps in a row, phone mockup)
  7. Reviews: one featured review, three smaller ones, link to the Reviews page
  8. Showroom: six photos in a 3-column grid, then the shop-front photo with directions
  9. FAQ (short), then the quote form
- **Photo grids:** every photo in a grid has the same ratio (4:3), 3 columns on laptop,
  2 on tablet, 1 on phone. No mixed-size rails.
- **Repetition budget:** "24h", "5 vjet" and the rating appear once each on the home page
  above the footer form, in the section that proves them.
- **Marquee:** the only looping motion on the site. Pauses on hover and focus; static for
  reduced motion.
- **Logos:** never redraw a manufacturer's logo. Use official files from the brand only.

## v3 (2 Dec 2026): more sections, type system tightened

- Type follows the VectorLab typography rule: three weights only (400 body, 500 labels and buttons, 600 headings), heading line-height 1.1–1.2, tracking no tighter than -0.02em. Scale, not weight, makes hierarchy.
- New sections, each answering one customer question:
  - Facts (home): four oversized numbers, the single moment of exaggerated scale on the page.
  - Spaces (home, products): "is this for my kind of place?" Homes, offices, hotels.
  - Care (home, services, cleaning page): when to clean, what neglect looks like, warning signs.
  - Guide (products): the four questions asked in the shop.
  - Install (services, buying-and-installation page): what a good installation includes. TODO(client): confirm the six checks match how the team works.
  - Instagram (home, showroom): three square real photos and one link out.
- Stock photos live in public/photos/stock (Pexels, no competitor logos, no unsafe-work scenes) and are always marked "illustrative" in visible text. The footer says which photos are the shop's own.
- Service galleries hold 3 or 6 photos so the 3-column grid never leaves a gap.

## v4 (2 Dec 2026): unique section forms, anti-AI audit fixes

Each new section uses a form no other section uses, so the page stops reading as "centered title + equal cards" repeated:
- Sizer (home, products): an instrument. Slider and sun choice, a large BTU readout, and the WhatsApp message it writes.
- Compare (products): a real table, stacked into pairs on phones.
- Noise (products): a decibel ruler. LN figures from Mitsubishi Electric's MSZ-LN25/35 specs (19 dB(A) quietest, 42 highest, outdoor 46 cooling); everyday sounds marked approximate. Phones get a sorted list with bars.
- Year (services, cleaning page): a 12-month calendar strip for cooling, heating and cleaning windows.
- Install was a grid of identical check-icon cards; it is now a numbered sequence, because installation is a sequence.

Audit fixes: focus ring now accent-ink (gold was ~2.2:1 on white), white on photos and video; form fields keep the ring; the select has its own label; pointer cursor on buttons, selects and option labels; desktop nav links 44px tall; video button 44px; hover-zoom durations moved onto the 300ms token.

## v5 (2 Dec 2026): hero redesign

The hero no longer puts a headline and two buttons over a darkened video (the most common template). The promise is set on white, the clip sits in its own frame below, and a nameplate modelled on the rating plate every unit carries overlaps the frame's lower edge. It holds the four facts people ask first: installation in 24 hours, 5-year warranty, 4.9 on Google from 52 reviews (linked), showroom on Karl Gega. Four small screw heads at its corners are the one tactile detail. The four-numbers band was removed from the home page because the plate now carries those facts, which also shortens the page.

## v6 (3 Dec 2026): structure, motion, interaction, UI/UX Pro Max rules

Structure: a technical-drawing frame. From 768px two hairlines run down the page at the content edges (16px outside the content column), every section opens on a full-width rule, and an 11px ink cross marks each join. It comes from installation drawings and holds every section on the same two edges.

Motion (300ms, ease-out, transform and opacity only, all off under reduced motion, content visible without JS):
- Hero: one load sequence. The video frame settles (scale .985 to 1), then the nameplate rises 24px into place.
- Section headings fade up 12px as they enter; their grids stagger in 50ms apart.
- Lines that mean something draw from the left: the process line, the year bars, the noise bars.
- Swapped content crossfades in 200ms (unit-type tabs, photo viewer).
- Header gains a soft shadow once content scrolls under it; nav links draw an underline on hover and for the current page.

Interaction:
- Unit types: a WAI-ARIA tab selector (arrow keys, Home, End) with a technical sketch per type showing where the unit goes and how the air moves.
- Gallery: every photo opens full size in a native modal dialog with previous/next, arrow keys, Escape, and focus returned to the photo.
- Brand strip: a pause button (WCAG 2.2.2).

UI/UX Pro Max rules fixed: nav-state-active (aria-current + underline), auto-rotation-controls (strip pause), breadcrumb-web (service pages), required-indicators and error-placement (asterisks, error under each field linked with aria-describedby), contrast-data (heating bar 3.4:1), dialog-focus (mobile menu moves focus in and back), touch-target-size (menu button, text links, footer links, phone links at 44px on touch), logo link now named "Alpha Klima, Home".

## v7 (3 Dec 2026): page openings

Every inner page opens with PageHero, one family with the home hero: a framed band of video or photo (82svh, 560 to 780px), the headline set low on a dark gradient (white text, contrast held by the gradient), a breadcrumb above it, and the nameplate overlapping the band's lower edge with the four facts that page answers first. Nameplate values that link (phone, WhatsApp, Maps, Google reviews) are whole-cell links.

| Page | Media | Headline (sq) |
| --- | --- | --- |
| Services | office cassette video | Nga kutia te dhoma e freskët, i njëjti ekip. |
| Products | stock bedroom with a black unit | Tre marka, çdo madhësi dhome, të ndezura në mur. |
| Showroom | own photo, shop at dusk | Ejani t'i dëgjoni. Ose më saktë, mos i dëgjoni. |
| Reviews | living-room video | 52 klientë. Mesatarja 4.9. |
| Contact | stock outdoor unit on a white wall | Telefononi sot. Montojmë brenda 24 orësh. |
| Service pages | the service's own clip, or its photo | the service's SEO title, plus call and WhatsApp |

## v2 design (3 Dec 2026): the showroom wall, a system to reuse

Research and sources: /home/claude/proklima/design-research.md. Before/after screenshots:
/home/claude/proklima/design-shots/ (before-*, after-*). Colours (section 4 tokens in
globals.css) and the logo are unchanged.

**Concept.** Proklima's showroom has three display walls: orange with Fujitsu, black with the copper
pipes and Cooper&Hunter, white with Sanys. The home page opens on them as three equal portrait panels
under a centred headline. That is the one memorable moment; everything after it is quiet, white,
and built from five parts. The owner's photos are portrait phone frames (720x1280), so every layout
keeps them upright (9:16, 3:4, 4:5); nothing portrait is stretched into a wide band.

**Five parts (reuse these on the next sites).**

1. *Opening.* Home: centred H1 (max 20ch), one line, call + WhatsApp, three equal portrait photos,
   the nameplate overlapping their lower edge (`Hero`). Inner pages: two equal halves, text on white
   left (breadcrumb, H1 at most 60px, one line, actions; the text block sits on the photo's bottom
   edge), one real portrait photo right, the nameplate flat across both halves (`PageHero`). No text on
   photos, no dark gradients. A stock clip is used only where a page has no photo of its own, and
   then lower on the page with a visible "illustrative" caption.
2. *Section head.* `SectionHead align="center"` for moments (showroom tools, process);
   `align="split"` for working sections: title in the left half, the line and one action in the right
   half on one baseline. Long lists use the sticky variant: title held in the left half, content in the
   right (FAQ, Why, Install, Guide).
3. *Card.* `.card` + `.tile`: photo, title, one line, one `.text-link`. No box, no inner padding,
   the whole card is the link. Hover: photo scales 1.025 over 300ms, title underlines. On phones
   cards become rows (120px portrait thumbnail left, text right) so three fit on about one screen.
4. *Hairline list.* An ink rule on top, line-coloured rules between rows (`.facts`, includes/signs,
   FAQ, Why, product catalogue, numbers). Numbers only where the content is a sequence
   (installation steps, process, "what is included").
5. *Contact.* The showroom block (shop front upright beside address / hours / phone, directions +
   call) and the closing block (phone number set large, call + WhatsApp, address and hours, the form
   in the one ink-bordered panel). The footer repeats the slogan, call + WhatsApp, then services,
   pages, showroom and contact columns, then the legal row with the language switch.

**Grids.** Photos in a grid share one ratio. Three photos stay three across on every screen (one row
like the walls); six or more go 3 across on laptops, 2 on phones; projects (8) go 4 across in two full
rows, the home page shows three. Odd leftovers are centred, never left hanging.

**Type.** Archivo only. H1 home clamp(36–68px), page H1 clamp(36–60px), H2 clamp(30–52px), H3
20–24px, lead 17–20px, body 16–18px. Weights 400 / 500 / 600. Sentence case. Headings max 14–20ch.

**Space.** `section-y` 72 / 96 / 112px (phone / tablet / laptop). 24px gutters. Two equal halves or
three equal columns; nothing in between. The drawing frame (two hairlines and the corner crosses)
stays, and nothing breaks out of it except the brand marquee.

**Header.** 72px (64 on phones). Logo left, five page links centred (muted text, ink on hover with an
ink bar; the current page has an orange 3px bar on the header's bottom hairline and aria-current),
language and the orange call button right. The phone menu ends with call, WhatsApp, address and hours.

**Motion.** One load sequence (the three walls settle 50ms apart, then the plate rises; inner pages:
the photo settles), lines that mean something draw in (process line, year and noise bars), hover and
press feedback 150–300ms, FAQ open 250–300ms, the brand marquee with its pause button. Headings and
grids no longer fade up on scroll. Everything is static under prefers-reduced-motion.

**Checks run.** `next typegen`, `tsc --noEmit`, `next build` clean; no horizontal overflow at 375,
768, 1024 and 1440 on all 26 pages (sq and en); text contrast 4.5:1 or more on solid backgrounds;
keyboard focus visible (2px accent-ink ring, inset on header links); form field borders 3:1.

**Home order.** Hero (walls), brands marquee, needs (3 doors), why (3 proofs), sizer, process,
seasons, projects (3), showroom block, FAQ, quote. The gallery, Instagram row and "spaces" cards
moved off the home page; they remain on Showroom, Projects and Products.
