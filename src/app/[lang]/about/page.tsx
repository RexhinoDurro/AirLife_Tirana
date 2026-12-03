import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import Image from "next/image";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { businessSchema } from "@/lib/schema";
import { site } from "@/content/site";
import { aboutPhotos } from "@/content/media";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHead } from "@/components/ui/section-head";
import { Gallery } from "@/components/home/gallery";
import { Visit } from "@/components/home/visit";
import { Instagram } from "@/components/home/instagram";
import { FinalCta } from "@/components/home/final-cta";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, path: paths.about, title: dict.meta.pageTitles.about, description: dict.pages.about.sub });
}

export default async function AboutPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const t = dict.pages.about;
  const lead = aboutPhotos;
  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <PageHero dict={dict} title={dict.heroes.about.title} sub={dict.heroes.about.sub} crumbs={[{ label: dict.nav.home, href: localePath(locale) }, { label: dict.nav.about }]} media={{ photo: dict.gallery.photos[0].src, alt: dict.heroes.about.alt, position: "75% 50%" }} plate={dict.heroes.about.plate.map((it, i) => ({ ...it, href: [site.google.mapsUrl, site.contact.phoneHref, undefined, undefined][i] }))} />

      {/* Three systems from their own jobs, upright and equal, as in the home opening. */}
      <section aria-label={t.galleryTitle} className="pb-20 md:pb-28">
        <ul className="page-x grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {lead.map((p) => (
            <li key={p.src}>
              <figure>
                <div className="tile aspect-[9/16] sm:aspect-[3/4]">
                  <Image src={p.src} alt={p.caption[locale]} fill sizes="33vw" className="object-cover" />
                </div>
                <figcaption aria-hidden="true" className="type-small mt-3 hidden text-muted sm:block">{p.caption[locale]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* What you find: three short paragraphs side by side. Not a sequence, so not numbered. */}
      <section aria-labelledby="story-title" className="section-y border-t border-line">
        <div className="page-x">
          <SectionHead id="story-title" title={t.storyTitle} align="split" />
          <ul className="mt-12 grid gap-x-6 gap-y-8 md:grid-cols-3">
            {t.story.map((p) => (
              <li key={p} className="border-t border-ink pt-6">
                <p className="text-lg leading-relaxed">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* In numbers: four cells on one hairline plate, the one oversized type on the page. */}
      <section aria-labelledby="numbers-title" className="section-y border-t border-line">
        <div className="page-x">
          <SectionHead id="numbers-title" title={t.numbersTitle} align="split" />
          <ul className="mt-12 grid grid-cols-2 border-t border-ink lg:grid-cols-4">
            {t.numbers.map((n, i) => (
              <li key={n.label} className={`border-b border-line py-8 pr-4 ${i % 2 ? "pl-6 border-l" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i > 0 ? "lg:border-l lg:pl-6" : ""}`}>
                <p className="type-num text-[clamp(2.75rem,1.8rem+3vw,5rem)] leading-none font-semibold tracking-[-0.02em] [font-stretch:112%]">{n.value}</p>
                <p className="mt-4 max-w-[22ch] text-muted">{n.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Gallery locale={locale} dict={dict} count={9} link={false} />
      <Instagram dict={dict} />
      <Visit dict={dict} />
      <FinalCta locale={locale} dict={dict} source="about" />
    </>
  );
}
