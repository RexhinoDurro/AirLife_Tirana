import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { products } from "@/content/products";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

/**
 * The brands as a 2 x 2 catalogue: each entry is an upright photo of our own (a
 * job) beside the brand, the range, one paragraph and one action. Brands without a photo sit in
 * an equal row below.
 */
export function ProductList({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.pages.products;
  const withPhoto = products.filter((p) => p.photos.length);
  const without = products.filter((p) => !p.photos.length);
  const ask = (brand: string, name: string) => whatsappLink(`${dict.cta.whatsappText} ${brand} ${name}.`);
  return (
    <section aria-labelledby="models-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="models-title" title={t.brandsTitle} align="split" />
        <ul className="mt-12 grid gap-x-6 border-t border-ink md:grid-cols-2">
          {withPhoto.map((p) => (
            <li key={p.id} id={p.id} className="grid scroll-mt-32 grid-cols-[7.5rem_1fr] items-start gap-x-5 border-b border-line py-8 sm:grid-cols-[minmax(0,13rem)_1fr] sm:gap-x-8">
              <div className="tile aspect-[3/4]">
                <Image src={p.photos[0].src} alt={p.photos[0].alt[locale]} fill sizes="(min-width: 640px) 208px, 120px" className="object-cover" />
              </div>
              <div className="flex h-full flex-col">
                <p className="type-small text-muted">{p.brand}</p>
                <h3 className="type-h3 mt-1">{p.name[locale]}</h3>
                <p className="mt-3 flex-1 text-muted">{p.text[locale]}</p>
                <a href={ask(p.brand, p.name[locale])} className="text-link mt-5 inline-flex min-h-11 items-center gap-2 self-start sm:min-h-0">
                  <WhatsAppIcon className="size-4" />
                  {t.ask}
                </a>
              </div>
            </li>
          ))}
        </ul>
        {without.length ? (
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {without.map((p) => (
              <div key={p.id} id={p.id} className="scroll-mt-32 border-t border-ink pt-6">
                <p className="type-small text-muted">{p.brand}</p>
                <h3 className="type-h3 mt-1">{p.name[locale]}</h3>
                <p className="mt-3 max-w-[46ch] text-muted">{p.text[locale]} {t.noPhoto}</p>
                <a href={ask(p.brand, p.name[locale])} className="text-link mt-5 inline-flex items-center gap-2">
                  <WhatsAppIcon className="size-4" />
                  {t.ask}
                </a>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
