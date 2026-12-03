import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { services } from "@/content/services";
import { SectionHead } from "@/components/ui/section-head";

/** The six services as equal portrait cards: two full rows of three on laptops, rows of photo and text on phones. */
export function ServiceCards({ locale, dict, withHeading = true }: { locale: Locale; dict: Dictionary; withHeading?: boolean }) {
  const s = dict.services;
  return (
    <section id="sherbimet" aria-labelledby={withHeading ? "services-title" : undefined} aria-label={withHeading ? undefined : s.title} className={withHeading ? "section-y border-t border-line" : "pb-20 md:pb-28"}>
      <div className="page-x">
        {withHeading && <SectionHead id="services-title" title={s.title} sub={s.sub} align="split" />}
        <ul className={`grid gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3 ${withHeading ? "mt-12" : ""}`}>
          {services.map((svc) => (
            <li key={svc.slug} className="flex">
              <Link href={localePath(locale, paths.service(svc.slug))} className="card grid w-full grid-cols-[7.5rem_1fr] items-start gap-x-5 sm:flex sm:flex-col">
                <div className="tile aspect-[3/4] sm:aspect-[4/5] sm:w-full">
                  <Image src={svc.photo} alt={svc.photoAlt[locale]} fill sizes="(min-width: 1280px) 380px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 120px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col sm:mt-6">
                  <h3 className="type-h3 card-title">{svc.title[locale]}</h3>
                  <p className="mt-2 flex-1 text-muted">{svc.short[locale]}</p>
                  <span className="text-link mt-4 self-start sm:mt-5">{dict.pages.service.see}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
