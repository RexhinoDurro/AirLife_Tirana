import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Nameplate } from "@/components/ui/nameplate";

/**
 * First screen. The promise is set on white on the vertical axis; under it three equal portrait
 * panels: the new showroom on Rruga Ndre Mjeda (their only current shop photo, a landscape frame
 * cropped on its display wall) and two finished jobs of their own (VRF cassettes, a Mitsubishi
 * Electric floor console). The caption under the plate says which is which. The nameplate
 * overlaps their lower edge with the four facts people ask first.
 */
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16">
      <div className="page-x text-center">
        <h1 id="hero-title" className="mx-auto max-w-[20ch] text-[clamp(2.25rem,1.3rem+3.3vw,4.25rem)] leading-[1.06] font-semibold tracking-[-0.02em] [font-stretch:110%] text-balance">
          {t.title}
        </h1>
        <p className="type-lead mx-auto mt-5 max-w-[52ch] text-muted">{t.sub}</p>
        <div className="hero-actions mt-8 hidden justify-center gap-3 sm:flex">
          <a href={site.contact.phoneHref} className="btn btn-gold">
            <PhoneIcon className="size-5" />
            {dict.cta.call}
          </a>
          <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-line">
            <WhatsAppIcon className="size-5" />
            {dict.cta.whatsapp}
          </a>
        </div>
      </div>

      <div className="page-x mt-10 sm:mt-14">
        <ul className="wall-in grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {t.walls.map((w, i) => (
            <li key={w.src} className="tile aspect-[9/16] sm:aspect-[3/4]">
              <Image
                src={w.src}
                alt={w.alt}
                fill
                preload={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="(min-width: 1280px) 380px, 33vw"
                className="object-cover"
                style={{ objectPosition: w.position }}
              />
            </li>
          ))}
        </ul>
      </div>

      <Nameplate items={t.plate.items} label={t.plate.label} className="mt-4 sm:-mt-16" />
      <p className="page-x type-small mt-5 text-center text-muted">{t.wallsNote}</p>
    </section>
  );
}
