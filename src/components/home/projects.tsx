import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { projects } from "@/content/media";
import { SectionHead } from "@/components/ui/section-head";
import { PlayIcon } from "@/components/ui/icons";

/**
 * Jobs from Air Life's own Instagram (@airlife.tirana) as equal portrait cards. Each opens its
 * post; reels carry a small play mark and "Watch", the one photo post does not. The home page
 * shows three across; the Projects page shows all eight, four across (two full rows).
 */
export function Projects({ locale, dict, limit, withHeading = true }: { locale: Locale; dict: Dictionary; limit?: number; withHeading?: boolean }) {
  const t = dict.projects;
  const list = limit ? projects.slice(0, limit) : projects;
  const cols = list.length % 4 === 0 ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-2 md:grid-cols-3";
  const newTab = locale === "sq" ? "hapet në një skedë të re" : "opens in a new tab";
  return (
    <section aria-labelledby={withHeading ? "projects-title" : undefined} aria-label={withHeading ? undefined : t.title} className="section-y border-t border-line">
      <div className="page-x">
        {withHeading ? (
          <SectionHead id="projects-title" title={t.title} sub={t.sub} align="split">
            {limit ? <Link href={localePath(locale, paths.projects)} className="text-link">{t.more}</Link> : null}
          </SectionHead>
        ) : null}
        <ul className={`${withHeading ? "mt-12 " : ""}grid gap-x-4 gap-y-10 sm:gap-x-6 ${cols}`}>
          {list.map((p, i) => {
            const reel = p.href.includes("/reel/");
            return (
              <li key={p.href} className={list.length === 3 && i === 2 ? "hidden md:block" : undefined}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="card block rounded-[var(--radius-md)] focus-visible:outline-offset-4">
                  <div className="tile aspect-[3/4]">
                    <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover" />
                    {reel ? (
                      <span aria-hidden="true" className="reel-mark">
                        <PlayIcon className="size-3.5" />
                      </span>
                    ) : null}
                  </div>
                  <h3 className="card-title mt-4 text-[1.0625rem] leading-snug font-semibold [font-stretch:106%]">{p.title[locale]}</h3>
                  <p className="type-small mt-1 text-muted">
                    {p.system[locale]}
                    {p.date ? `, ${p.date[locale]}` : ""}
                  </p>
                  <p className="type-small mt-2 font-medium text-accent-ink">
                    {reel ? t.watch : dict.instagram.action}
                    <span className="sr-only"> ({newTab})</span>
                  </p>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
