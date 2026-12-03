import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

/** What a good installation includes, in the order the work is done: two upright job photos on one half, the numbered sequence on the other. */
export function Install({ dict }: { dict: Dictionary }) {
  const t = dict.install;
  return (
    <section aria-labelledby="install-title" className="section-y border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2">
        <div className="md:sticky md:top-[calc(var(--header-h)+40px)] md:self-start">
          <h2 id="install-title" className="type-h2 max-w-[16ch]">{t.title}</h2>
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
        <ol className="border-t border-ink md:mt-2">
          {t.items.map((it, i) => (
            <li key={it.title} className="flex gap-5 border-b border-line py-6">
              <span className="type-num w-8 shrink-0 text-[1.5rem] leading-[1.2] font-semibold text-accent-ink">{i + 1}</span>
              <div>
                <h3 className="type-h3">{it.title}</h3>
                <p className="mt-2 text-muted">{it.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
