import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";

/**
 * The showroom moment: two equal halves, the real showroom (their one photo of the new shop on
 * Rruga Ndre Mjeda, cropped on its display wall) beside the address, hours and phone as a
 * hairline list, with directions and a call.
 */
export function Visit({ dict }: { dict: Dictionary }) {
  const t = dict.visit;
  const c = dict.contact;
  const front = dict.gallery.photos[0];
  const rows = [
    { k: c.address, v: `${site.address.street}, ${site.address.area}, ${site.address.city}`, href: site.google.mapsUrl },
    { k: c.hours, v: c.hoursValue, href: null },
    { k: c.phone, v: site.contact.phoneDisplay, href: site.contact.phoneHref },
  ];
  return (
    <section aria-labelledby="visit-title" className="section-y border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2 md:items-center">
        <div className="tile order-2 aspect-[4/5]">
          <Image src={front.src} alt={front.alt} fill sizes="(min-width: 1280px) 592px, (min-width: 768px) 50vw, 100vw" className="object-cover object-[75%_50%]" />
        </div>
        <div className="order-1 lg:pr-10">
          <h2 id="visit-title" className="type-h2 max-w-[16ch]">{t.title}</h2>
          <dl className="facts mt-10 border-y border-ink">
            {rows.map((r) => (
              <div key={r.k} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="type-small pt-0.5 text-muted">{r.k}</dt>
                <dd className="text-lg font-medium">
                  {r.href ? <a href={r.href} className="underline decoration-line decoration-1 underline-offset-[6px] transition-colors duration-150 hover:decoration-ink">{r.v}</a> : r.v}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={site.google.mapsUrl} className="btn btn-gold">
              <PinIcon className="size-5" />
              {dict.cta.directions}
            </a>
            <a href={site.contact.phoneHref} className="btn btn-line">
              <PhoneIcon className="size-5" />
              {dict.cta.call}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
