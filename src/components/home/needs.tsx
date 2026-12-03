import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { SectionHead } from "@/components/ui/section-head";

export function hrefFor(locale: Locale, key: string) {
  if (key.startsWith("service:")) return localePath(locale, paths.service(key.slice(8)));
  return localePath(locale, key === "products" ? paths.products : paths.services);
}

/** Three doors by situation: equal portrait photos of our own jobs, each card opening the page that answers it. */
export function Needs({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.needs;
  return (
    <section aria-labelledby="needs-title" className="section-y">
      <div className="page-x">
        <SectionHead id="needs-title" title={t.title} sub={t.sub} align="split" />
        <ul className="mt-10 grid gap-x-6 gap-y-8 md:mt-12 md:grid-cols-3 md:gap-y-12">
          {t.items.map((item) => (
            <li key={item.title} className="flex">
              {/* Phones: a row (photo left, text right) so all three doors fit on about one screen. */}
              <Link href={hrefFor(locale, item.href)} className="card grid w-full grid-cols-[7.5rem_1fr] items-start gap-x-5 md:flex md:flex-col">
                <div className="tile aspect-[3/4] md:aspect-[4/5] md:w-full">
                  <Image src={item.photo} alt={item.alt} fill sizes="(min-width: 1280px) 380px, (min-width: 768px) 33vw, 120px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col md:mt-6">
                  <h3 className="type-h3 card-title">{item.title}</h3>
                  <p className="mt-2 flex-1 text-muted">{item.text}</p>
                  <span className="text-link mt-4 self-start md:mt-5">{item.action}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
