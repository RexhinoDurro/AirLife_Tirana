import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { SectionHead } from "@/components/ui/section-head";
import { InstagramIcon } from "@/components/ui/icons";

/** Three square photos (the Instagram grid shape) and one link out. */
export function Instagram({ dict }: { dict: Dictionary }) {
  const t = dict.instagram;
  const href = site.socials.find((s) => s.id === "instagram")?.href ?? "#";
  return (
    <section aria-labelledby="instagram-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="instagram-title" title={t.title} sub={t.sub} align="split">
          <a href={href} className="btn btn-line">
            <InstagramIcon className="size-5" />
            {t.action} {t.handle}
          </a>
        </SectionHead>
        <ul className="mt-12 grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {t.photos.map((p) => (
            <li key={p.src} className="tile aspect-square">
              <Image src={p.src} alt={p.alt} fill sizes="33vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
