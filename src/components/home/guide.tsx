import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

/** Buying guide: the four questions asked in the shop as a hairline list on one half, two upright photos on the other. */
export function Guide({ dict }: { dict: Dictionary }) {
  const t = dict.guide;
  return (
    <section aria-labelledby="guide-title" className="section-y border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2">
        <div className="md:order-2 md:sticky md:top-[calc(var(--header-h)+40px)] md:self-start">
          <h2 id="guide-title" className="type-h2 max-w-[16ch]">{t.title}</h2>
          <p className="type-lead mt-5 max-w-[44ch] text-muted">{t.sub}</p>
          <ul className="mt-10 grid grid-cols-2 gap-2 sm:gap-4">
            {t.photos.map((p) => (
              <li key={p.src} className="tile aspect-[3/4]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
          <p className="type-small mt-3 text-muted">{t.note}</p>
        </div>
        <dl className="border-t border-ink md:order-1 md:mt-2">
          {t.items.map((it) => (
            <div key={it.q} className="border-b border-line py-7">
              <dt className="type-h3">{it.q}</dt>
              <dd className="mt-3 max-w-[48ch] text-muted">{it.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
