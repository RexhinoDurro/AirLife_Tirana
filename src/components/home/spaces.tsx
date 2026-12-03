import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "@/components/ui/section-head";
import { hrefFor } from "@/components/home/needs";

/** Three spaces, three equal upright photos with text under each: answers "is this for my kind of place?" */
export function Spaces({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.spaces;
  return (
    <section aria-labelledby="spaces-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="spaces-title" title={t.title} sub={t.sub} align="split" />
        <ul className="mt-10 grid gap-x-6 gap-y-8 md:mt-12 md:grid-cols-3 md:gap-y-12">
          {t.items.map((s) => (
            <li key={s.title} className="flex">
              <Link href={hrefFor(locale, s.href)} className="card grid w-full grid-cols-[7.5rem_1fr] items-start gap-x-5 md:flex md:flex-col">
                <div className="tile aspect-[3/4] md:aspect-[4/5] md:w-full">
                  <Image src={s.photo} alt={s.alt} fill sizes="(min-width: 1280px) 380px, (min-width: 768px) 33vw, 120px" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col md:mt-6">
                  <h3 className="type-h3 card-title">{s.title}</h3>
                  <p className="mt-2 flex-1 text-muted">{s.text}</p>
                  <span className="text-link mt-4 self-start md:mt-5">{s.action}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="type-small mt-8 text-muted">{t.note}</p>
      </div>
    </section>
  );
}
