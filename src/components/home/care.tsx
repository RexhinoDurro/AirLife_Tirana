import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";

/**
 * Professional cleaning (their own line: "Pastrimi profesional i kondicionerit nuk është luks,
 * është domosdoshmëri"): two equal halves. A real job photo, upright, on one side; on the other,
 * the clean before summer and before winter as two hairline rows, then the signs that it's time.
 */
export function Care({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.care;
  return (
    <section aria-labelledby="care-title" className="section-y border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2">
        <figure className="order-2 md:order-1">
          <div className="tile aspect-[4/5]">
            <Image src={t.photo} alt={t.alt} fill sizes="(min-width: 1280px) 592px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="type-small mt-3 text-muted">{t.caption}</figcaption>
        </figure>
        <div className="order-1 flex flex-col md:order-2 lg:pl-10">
          <h2 id="care-title" className="type-h2 max-w-[14ch]">{t.title}</h2>
          <p className="type-lead mt-5 max-w-[40ch] text-muted">{t.sub}</p>
          <ul className="mt-10 border-t border-ink">
            {t.seasons.map((s) => (
              <li key={s.title} className="border-b border-line py-6">
                <h3 className="type-h3">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 font-semibold">{t.signsTitle}</h3>
          <ul className="mt-3 space-y-2 text-muted">
            {t.signs.map((s) => (
              <li key={s} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-4 shrink-0 bg-ink" />
                {s}
              </li>
            ))}
          </ul>
          <Link href={localePath(locale, paths.service("servis-pastrim"))} className="btn btn-dark mt-10 self-start">{t.action}</Link>
        </div>
      </div>
    </section>
  );
}
