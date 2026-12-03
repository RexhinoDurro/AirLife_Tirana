import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site, whatsappLink } from "@/content/site";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/logo";
import { FacebookIcon, InstagramIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { LanguageSwitch } from "./language-switch";

const link = "inline-flex min-h-11 items-center text-muted transition-colors duration-150 hover:text-ink lg:min-h-9";

/**
 * A second navigation: the slogan and the two ways to reach the shop on top, then four equal
 * columns (services, pages, showroom, contact), then the legal row.
 */
export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const instagram = site.socials.find((s) => s.id === "instagram");
  const facebook = site.socials.find((s) => s.id === "facebook");
  const pages = [
    { href: localePath(locale, paths.services), label: dict.nav.services },
    { href: localePath(locale, paths.products), label: dict.nav.products },
    { href: localePath(locale, paths.about), label: dict.nav.about },
    { href: localePath(locale, paths.projects), label: dict.nav.projects },
    { href: localePath(locale, paths.contact), label: dict.nav.contact },
  ];
  return (
    <footer className="border-t border-ink">
      <div className="page-x grid gap-x-6 gap-y-8 py-14 md:grid-cols-2 md:items-end md:py-16">
        <div>
          <Logo tagline className="h-11 w-auto" />
          <p className="type-h3 mt-6 max-w-[22ch]">{dict.footer.tagline}</p>
        </div>
        <div>
          <p className="max-w-[44ch] text-muted">{dict.footer.lead}</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={site.contact.phoneHref} className="btn btn-gold">
              <PhoneIcon className="size-5" />
              {dict.cta.call}
            </a>
            <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-line">
              <WhatsAppIcon className="size-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="page-x">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line py-12 lg:grid-cols-4">
          <div>
            <h2 className="type-label">{dict.nav.services}</h2>
            <ul className="mt-3">
              {services.map((s) => (
                <li key={s.slug}><Link href={localePath(locale, paths.service(s.slug))} className={link}>{s.title[locale]}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-label">{dict.nav.menu}</h2>
            <ul className="mt-3">
              <li><Link href={localePath(locale)} className={link}>{dict.nav.home}</Link></li>
              {pages.map((p) => (
                <li key={p.href}><Link href={p.href} className={link}>{p.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-label">{dict.nav.about}</h2>
            <address className="mt-3 text-muted not-italic">
              <a href={site.google.mapsUrl} className={link}>{site.address.street}</a>
              <p>{site.address.area}, {site.address.city}</p>
              <p className="mt-3">{dict.contact.hoursValue}</p>
            </address>
          </div>
          <div>
            <h2 className="type-label">{dict.nav.contact}</h2>
            <ul className="mt-3">
              <li><a href={site.contact.phoneHref} className={`${link} type-num`}>{site.contact.phoneDisplay}</a></li>
              <li><a href={whatsappLink(dict.cta.whatsappText)} className={link}>WhatsApp</a></li>
              {instagram ? (
                <li>
                  <a href={instagram.href} className={`${link} gap-2`}>
                    <InstagramIcon className="size-4" />
                    {dict.instagram.handle}
                  </a>
                </li>
              ) : null}
              {facebook ? (
                <li>
                  <a href={facebook.href} className={`${link} gap-2`}>
                    <FacebookIcon className="size-4" />
                    {facebook.label}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="page-x type-small flex flex-col gap-x-6 gap-y-2 py-5 text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>© {year} {site.name}. {dict.footer.rights}{site.registration ? ` NIPT ${site.registration}` : ""}</p>
          <p className="lg:max-w-[60ch] lg:text-center">{dict.footer.note}</p>
          <div className="flex items-center gap-4">
            <Link href={localePath(locale, paths.privacy)} className={link}>{dict.footer.privacy}</Link>
            <LanguageSwitch locale={locale} />
          </div>
        </div>
      </div>
    </footer>
  );
}
