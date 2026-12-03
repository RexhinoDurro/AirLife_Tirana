import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { videos, type VideoKey } from "@/content/media";
import { VideoFrame } from "@/components/ui/video-frame";
import { Nameplate, type PlateItem } from "@/components/ui/nameplate";

type Crumb = { label: string; href?: string };

/**
 * Inner-page opening: two equal halves. The text on white on the left (breadcrumb, headline,
 * one line, actions), one real portrait photo on the right in the shape it was taken, and the
 * nameplate across both halves with the facts this page answers first. A photo is preferred;
 * a stock clip is used only when the page has no photo of its own.
 */
export function PageHero({
  dict,
  title,
  sub,
  crumbs,
  media,
  plate,
  children,
}: {
  dict: Dictionary;
  title: string;
  sub: string;
  crumbs: Crumb[];
  media: { video?: VideoKey | null; photo?: string; alt: string; position?: string };
  plate: PlateItem[];
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="pt-6 pb-14 sm:pt-10 sm:pb-20">
      <div className="page-x">
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 md:items-stretch">
          <div className="flex flex-col md:py-4">
            <nav aria-label="Breadcrumb" className="type-small text-muted">
              <ol className="flex flex-wrap items-center gap-x-1.5">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex items-center gap-x-1.5">
                    {i > 0 ? <span aria-hidden="true" className="text-line">/</span> : null}
                    {c.href ? (
                      <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-ink hover:underline">{c.label}</Link>
                    ) : (
                      <span aria-current="page" className="text-ink">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <div className="mt-6 md:mt-auto">
              <h1 id="page-title" className="max-w-[16ch] text-[clamp(2.25rem,1.45rem+2.4vw,3.75rem)] leading-[1.08] font-semibold tracking-[-0.02em] [font-stretch:110%] text-balance">{title}</h1>
              <p className="type-lead mt-6 max-w-[44ch] text-muted">{sub}</p>
              {children ? <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div> : null}
            </div>
          </div>

          <div className="hero-frame tile aspect-[4/5] md:aspect-auto md:min-h-[clamp(440px,62svh,620px)]">
            {media.photo ? (
              <Image src={media.photo} alt={media.alt} fill preload sizes="(min-width: 1280px) 592px, (min-width: 768px) 50vw, 100vw" className="object-cover" style={{ objectPosition: media.position ?? "center" }} />
            ) : media.video ? (
              <VideoFrame video={videos[media.video]} label={media.alt} pauseLabel={dict.video.pause} playLabel={dict.video.play} priority controlsTop className="absolute inset-0" />
            ) : null}
          </div>
        </div>

        <Nameplate items={plate} label={dict.hero.plate.label} variant="flat" className="mt-6" />
      </div>
    </section>
  );
}
