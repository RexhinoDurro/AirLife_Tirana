import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { QuoteForm } from "@/components/forms/quote-form";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

/**
 * Closes every page. Two equal halves: on the left the fastest ways in (the phone number set
 * large, WhatsApp, the showroom and its hours as a hairline list); on the right the form in the
 * one bordered panel of the section.
 */
export function FinalCta({ locale, dict, source = "home" }: { locale: Locale; dict: Dictionary; source?: string }) {
  const t = dict.contact;
  const rows = [
    { k: t.address, v: `${site.address.street}, ${site.address.area}, ${site.address.city}`, href: site.google.mapsUrl },
    { k: t.hours, v: t.hoursValue, href: null },
  ];
  return (
    <section id="oferta" aria-labelledby="final-cta-title" className="section-y border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-12 lg:grid-cols-2">
        <div className="lg:pr-10">
          <h2 id="final-cta-title" className="type-h2 max-w-[14ch]">{t.title}</h2>
          <p className="type-lead mt-5 max-w-[44ch] text-muted">{t.sub}</p>

          <p className="type-small mt-10 text-muted">{t.phone}</p>
          <a href={site.contact.phoneHref} className="type-num mt-1 inline-block text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.02em] [font-stretch:108%] underline decoration-line decoration-2 underline-offset-[10px] transition-colors duration-150 hover:decoration-accent">
            {site.contact.phoneDisplay}
          </a>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={site.contact.phoneHref} className="btn btn-gold">
              <PhoneIcon className="size-5" />
              {dict.nav.call}
            </a>
            <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-line">
              <WhatsAppIcon className="size-5" />
              {dict.cta.whatsapp}
            </a>
          </div>

          <dl className="facts mt-10 border-y border-line">
            {rows.map((r) => (
              <div key={r.k} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="type-small pt-0.5 text-muted">{r.k}</dt>
                <dd className="font-medium">
                  {r.href ? <a href={r.href} className="underline decoration-line underline-offset-[5px] hover:decoration-ink">{r.v}</a> : r.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[var(--radius-md)] border border-ink p-6 sm:p-8">
          <QuoteForm locale={locale} dict={dict} source={source} />
        </div>
      </div>
    </section>
  );
}
