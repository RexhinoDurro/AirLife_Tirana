import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { site } from "@/content/site";
import { Projects } from "@/components/home/projects";
import { Instagram } from "@/components/home/instagram";
import { FinalCta } from "@/components/home/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.projects, title: dict.meta.pageTitles.projects, description: dict.heroes.projects.sub });
}

/**
 * Projects: the eight project stills from Instagram, then Instagram, then the quote form. No
 * review cards: Air Life's one Google rating has no text to quote.
 */
export default async function ProjectsPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const instagram = site.socials.find((s) => s.id === "instagram")?.href;
  return (
    <>
      <PageHero
        dict={dict}
        title={dict.heroes.projects.title}
        sub={dict.heroes.projects.sub}
        crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.projects }]}
        media={{ photo: "/photos/work/vrf-refnet-copper-branches.webp", alt: dict.heroes.projects.alt, position: "center 40%" }}
        plate={dict.heroes.projects.plate.map((it, i) => ({ ...it, href: i === 3 ? instagram : undefined }))}
      />
      <Projects locale={locale} dict={dict} withHeading={false} />
      <Instagram dict={dict} />
      <FinalCta locale={locale} dict={dict} source="projects" />
    </>
  );
}
