/**
 * Business facts in one place. Collected on 3 Dec 2026 from AIR LIFE's Instagram
 * (@airlife.tirana: bio, captions and graphics from Oct 2022 to Dec 2026), the old
 * Google Maps listing and the 2023 shop sign. Sources and open questions:
 * /home/claude/airlife/FACTS.md.
 *
 * Values marked TODO(client) still need the owner's confirmation before launch.
 */
export const site = {
  /** The brand on the sign and in every post. In running text: "Air Life". */
  name: "AIR LIFE",
  /** The name in their posts, handle and 2026 logo. Used as schema alternateName. TODO(client): registered company name. */
  legalName: "Air Life Tirana",

  // TODO(client): production domain. airlife.al is a placeholder until the client confirms it.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://airlife.al",

  contact: {
    /** As written on the shop signs and in every post. Phone and WhatsApp are the same number. */
    phoneDisplay: "069 293 6464",
    /** International form, for structured data. */
    phoneIntl: "+355 69 293 6464",
    phoneHref: "tel:+355692936464",
    whatsapp: "355692936464",
    // TODO(client): a 2026 post and their old site give two different addresses (see FACTS.md).
    // Neither is confirmed, so null hides the email everywhere.
    email: null as string | null,
  },

  /**
   * The new shop and showroom, open since April 2026 (Instagram bio and 2026 captions).
   * The old shop address (2023 to July 2024, still on the Google listing) is closed and never shown.
   */
  address: {
    street: "Rruga Ndre Mjeda",
    area: "ish parku i autobusëve",
    city: "Tiranë",
    // TODO(client): postal code. null leaves it out of the schema.
    postalCode: null as string | null,
    country: "AL",
    // Their own map pin, linked from the Instagram bio.
    lat: 41.3257065,
    lng: 19.7959976,
  },

  /**
   * TODO(client): confirm the hours. These come from the old Google listing (Monday to Saturday,
   * 08:00 to 20:00, Sunday closed); no post or graphic gives opening hours.
   */
  open24h: false,
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "20:00",
  },

  /**
   * The Google listing is old and unclaimed (it still shows the old shop): 5.0 from
   * one rating without text, about eight years old. Never quoted, never the headline. Maps links go
   * to the owner's own pin for the Ndre Mjeda shop, not to that listing.
   */
  google: {
    rating: 5.0,
    reviewCount: 1,
    mapsUrl: "https://maps.app.goo.gl/8xJGyWhhZopzvCd48",
    reviewsUrl: "https://maps.app.goo.gl/8xJGyWhhZopzvCd48",
    embedUrl: "https://www.google.com/maps?q=41.3257065,19.7959976&z=16&output=embed",
  },

  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/airlife.tirana/" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/AirLife.Tirana" },
  ],

  /**
   * The brands they sell now: Mitsubishi Electric (approved point of sale) and Hisense.
   * Older brands from 2022–2023 posts (Senio, Air Star, Nova clima, Clivet) are not listed.
   */
  brands: ["Mitsubishi Electric", "Hisense"],

  // TODO(client): NIPT. null hides it.
  registration: null as string | null,
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}
