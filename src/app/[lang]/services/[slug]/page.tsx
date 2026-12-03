import type { Metadata } from "next";
import { PageHero } from "@/components/home/page-hero";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { localeTags, locales } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { localePath, paths } from "@/lib/routes";
import { getService, services, serviceSlugs } from "@/content/services";
import { videos } from "@/content/media";
import { absoluteUrl, site, whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { VideoFrame } from "@/components/ui/video-frame";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { FinalCta } from "@/components/home/final-cta";
import { SectionHead } from "@/components/ui/section-head";
import { FaqList } from "@/components/ui/faq-list";
import { GalleryGrid } from "@/components/home/gallery-grid";
import { Install } from "@/components/home/install";
import { Year } from "@/components/home/year";

export function generateStaticParams() {
  return locales.flatMap((lang) => serviceSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const svc = getService(slug);
  if (!svc) return {};
  return pageMetadata({ locale, path: paths.service(slug), title: svc.seoTitle[locale], description: svc.intro[locale] });
}

export default async function ServicePage({ params }: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const svc = getService(slug);
  if (!svc) notFound();
  const t = dict.pages.service;
  const others = services.filter((s) => s.slug !== svc.slug);
  const video = svc.video ? videos[svc.video] : null;
  // The opening shows the service's own photo; the stock clip (labelled illustrative) sits further down.
  const videoAlt = (svc.videoAlt ?? svc.photoAlt)[locale];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: svc.title[locale],
              description: svc.intro[locale],
              areaServed: { "@type": "Country", name: "Albania" },
              provider: { "@id": absoluteUrl("/#business"), "@type": "HVACBusiness", name: site.name, telephone: site.contact.phoneIntl },
              url: absoluteUrl(localePath(locale, paths.service(svc.slug))),
              inLanguage: localeTags[locale].html,
            },
            {
              "@type": "FAQPage",
              mainEntity: svc.faqs.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: site.name, item: absoluteUrl(localePath(locale)) },
                { "@type": "ListItem", position: 2, name: t.breadcrumb, item: absoluteUrl(localePath(locale, paths.services)) },
                { "@type": "ListItem", position: 3, name: svc.title[locale] },
              ],
            },
          ],
        }}
      />

      {/* Opening: split header with the service's photo, nameplate below. */}
      <PageHero
        dict={dict}
        title={svc.seoTitle[locale]}
        sub={svc.intro[locale]}
        crumbs={[
          { label: dict.nav.home, href: localePath(locale) },
          { label: t.breadcrumb, href: localePath(locale, paths.services) },
          { label: svc.title[locale] },
        ]}
        media={{ photo: svc.photo, alt: svc.photoAlt[locale] }}
        plate={dict.heroes.service}
      >
        <a href={site.contact.phoneHref} className="btn btn-gold">
          <PhoneIcon className="size-5" />
          {dict.cta.call}
        </a>
        <a href={whatsappLink(`${dict.cta.whatsappText} (${svc.title[locale]})`)} className="btn btn-line">
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
      </PageHero>

      {/* What is included and when it makes sense: two equal halves, hairline lists. */}
      <section aria-labelledby="includes-title" className="section-y border-t border-line">
        <div className="page-x grid gap-x-6 gap-y-14 md:grid-cols-2">
          <div>
            <h2 id="includes-title" className="type-h2">{t.includes}</h2>
            <ol className="mt-8 border-t border-ink">
              {svc.includes[locale].map((item, i) => (
                <li key={item} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-4 text-lg">
                  <span className="type-num font-semibold text-accent-ink">{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="type-h2">{svc.signs.title[locale]}</h2>
            <ul className="mt-8 border-t border-ink">
              {svc.signs.items[locale].map((item) => (
                <li key={item} className="border-b border-line py-4 text-lg">{item}</li>
              ))}
            </ul>
          </div>
        </div>
        {video ? (
          <figure className="page-x mt-16">
            <VideoFrame video={video} label={videoAlt} pauseLabel={dict.video.pause} playLabel={dict.video.play} className="aspect-[16/9] rounded-[var(--radius-md)] md:aspect-[21/9]" />
            <figcaption className="type-small mt-3 text-muted">{videoAlt}</figcaption>
          </figure>
        ) : null}
      </section>

      {svc.gallery.length ? (
        <section aria-labelledby="svc-photos-title" className="section-y border-t border-line">
          <div className="page-x">
            <h2 id="svc-photos-title" className="sr-only">{t.photos}</h2>
            <GalleryGrid photos={svc.gallery.map((g) => ({ src: g.src, caption: g.alt[locale] }))} labels={dict.viewer} className="mt-0" />
            {svc.gallery.some((g) => g.src.includes("/stock/")) ? (
              <p className="type-small mt-6 text-center text-muted">{t.stockNote}</p>
            ) : null}
          </div>
        </section>
      ) : null}

      {svc.slug === "shitje-montim" ? <Install dict={dict} /> : null}
      {svc.slug === "servis-pastrim" ? <Year locale={locale} dict={dict} /> : null}

      {/* Service FAQ: sticky title left, questions right. */}
      <section aria-labelledby="svc-faq-title" className="section-y border-t border-line">
        <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2">
          <div className="md:sticky md:top-[calc(var(--header-h)+40px)] md:self-start">
            <h2 id="svc-faq-title" className="type-h2 max-w-[14ch]">{t.faq}</h2>
          </div>
          <FaqList items={svc.faqs.map((f) => ({ q: f.q[locale], a: f.a[locale] }))} />
        </div>
      </section>

      {/* Other services: one row of equal portrait cards. */}
      <section aria-labelledby="others-title" className="section-y border-t border-line">
        <div className="page-x">
          <SectionHead id="others-title" title={t.others} align="split">
            <Link href={localePath(locale, paths.services)} className="text-link">{dict.services.more}</Link>
          </SectionHead>
          <ul className="mt-12 flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6">
            {others.map((o) => (
              <li key={o.slug} className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(20%-1.2rem)]">
                <Link href={localePath(locale, paths.service(o.slug))} className="card block">
                  <div className="tile aspect-[4/5]">
                    <Image src={o.photo} alt={o.photoAlt[locale]} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
                  </div>
                  <p className="card-title mt-4 font-semibold [font-stretch:106%]">{o.title[locale]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta locale={locale} dict={dict} source={`service-${svc.slug}`} />
    </>
  );
}
