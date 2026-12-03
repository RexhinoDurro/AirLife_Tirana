import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { StarIcon } from "@/components/ui/icons";

/**
 * Three reasons, each standing on its proof (a real photo, or a real Google review once one
 * with text exists). Two equal halves: the title held on the left, the reasons as hairline rows
 * on the right, photo beside text. A different form from the three doors above it.
 */
export function Why({ dict }: { dict: Dictionary }) {
  const t = dict.why;
  return (
    <section aria-labelledby="why-title" className="section-y border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-10 md:grid-cols-2">
        <div className="md:sticky md:top-[calc(var(--header-h)+40px)] md:self-start">
          <h2 id="why-title" className="type-h2 max-w-[14ch]">{t.title}</h2>
        </div>
        <ul className="border-t border-ink">
          {t.items.map((item) => (
            <li key={item.title} className="grid grid-cols-[7.5rem_1fr] items-start gap-x-5 border-b border-line py-6 sm:grid-cols-[11rem_1fr] sm:gap-x-8 sm:py-8 lg:grid-cols-[13rem_1fr]">
              {item.proof.kind === "photo" ? (
                <div className="tile aspect-[3/4]">
                  <Image src={item.proof.src} alt={item.proof.alt} fill sizes="(min-width: 1024px) 208px, (min-width: 640px) 176px, 120px" className="object-cover" />
                </div>
              ) : (
                <figure className="flex aspect-[3/4] flex-col justify-center rounded-[var(--radius-md)] border border-line p-4">
                  <span className="flex text-accent" aria-label="5/5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} className="size-3.5" />
                    ))}
                  </span>
                  <blockquote lang="sq" className="type-small mt-3 font-medium">“{item.proof.quote}”</blockquote>
                  <figcaption className="type-small mt-2 text-muted">{item.proof.name}</figcaption>
                </figure>
              )}
              <div className="sm:pt-1">
                <h3 className="type-h3">{item.title}</h3>
                <p className="mt-3 max-w-[40ch] text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
