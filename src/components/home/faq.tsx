import { localeTags, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { JsonLd } from "@/components/ui/json-ld";
import { FaqList } from "@/components/ui/faq-list";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Two equal halves: the title and the way to ask anything else held in a sticky column on the
 * left, the questions as a hairline list on the right. Works without JavaScript.
 */
export function Faq({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.faq;
  return (
    <section aria-labelledby="faq-title" className="section-y border-t border-line">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: localeTags[locale].html,
          mainEntity: t.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2">
        <div className="md:sticky md:top-[calc(var(--header-h)+40px)] md:self-start">
          <h2 id="faq-title" className="type-h2 max-w-[14ch]">{t.title}</h2>
          <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-line mt-8">
            <WhatsAppIcon className="size-5" />
            {dict.cta.whatsapp}
          </a>
        </div>
        <FaqList items={t.items} />
      </div>
    </section>
  );
}
