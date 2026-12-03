import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { absoluteUrl, site } from "@/content/site";

/** LocalBusiness facts for search engines. Only facts that appear on the page. */
export function businessSchema(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": absoluteUrl("/#business"),
    name: site.name,
    alternateName: site.legalName,
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/og.jpg"),
    description: dict.meta.description,
    telephone: site.contact.phoneIntl,
    ...(site.contact.email ? { email: site.contact.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.area}`,
      addressLocality: site.address.city,
      ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.address.lat, longitude: site.address.lng },
    hasMap: site.google.mapsUrl,
    // One specification for the listed days (Monday to Saturday, 08:00 to 20:00; TODO(client): confirm).
    openingHoursSpecification: site.open24h
      ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "00:00", closes: "23:59" }]
      : [{ "@type": "OpeningHoursSpecification", dayOfWeek: [...site.hours.days], opens: site.hours.opens, closes: site.hours.closes }],
    areaServed: { "@type": "Country", name: "Albania" },
    brand: site.brands.map((name) => ({ "@type": "Brand", name })),
    sameAs: site.socials.map((s) => s.href),
    availableLanguage: ["sq", "en"],
  };
}
