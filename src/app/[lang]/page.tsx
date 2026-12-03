import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/metadata";
import { businessSchema } from "@/lib/schema";
import { JsonLd } from "@/components/ui/json-ld";
import { Hero } from "@/components/home/hero";
import { Visit } from "@/components/home/visit";
import { BrandStrip } from "@/components/home/brand-strip";
import { Needs } from "@/components/home/needs";
import { Why } from "@/components/home/why";
import { Process } from "@/components/home/process";
import { Projects } from "@/components/home/projects";
import { Faq } from "@/components/home/faq";
import { Sizer } from "@/components/home/sizer";
import { FinalCta } from "@/components/home/final-cta";
import { Care } from "@/components/home/care";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  return pageMetadata({ locale, title: dict.meta.siteTitle, description: dict.meta.description, absoluteTitle: true });
}

/**
 * Home (v2): one question per section, each in its own form. The showroom and two jobs open the page;
 * the photo gallery, the Instagram row and the "spaces" cards live on the Showroom, Projects and
 * Products pages, so the home page stays short on a phone.
 */
export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <JsonLd data={businessSchema(locale, dict)} />
      <Hero dict={dict} />
      <BrandStrip dict={dict} />
      <Needs locale={locale} dict={dict} />
      <Why dict={dict} />
      <Sizer locale={locale} dict={dict} />
      <Process dict={dict} />
      <Care locale={locale} dict={dict} />
      <Projects locale={locale} dict={dict} limit={3} />
      <Visit dict={dict} />
      <Faq locale={locale} dict={dict} />
      <FinalCta locale={locale} dict={dict} />
    </>
  );
}
