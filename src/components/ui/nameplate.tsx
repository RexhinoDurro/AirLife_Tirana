export type PlateItem = { k: string; v: string; note?: string; href?: string };

/**
 * The nameplate: the rating plate every unit carries, reused as the page's fact strip, once per page.
 * float: overlaps the photos above it (home hero), with the one float shadow.
 * flat: sits under a split page header across the full content width, hairline only.
 * Four small screw heads at the corners are its only ornament.
 */
export function Nameplate({ items, label, className = "", variant = "float" }: { items: PlateItem[]; label: string; className?: string; variant?: "float" | "flat" }) {
  const four = items.length === 4;
  const flat = variant === "flat";
  return (
    <div className={`hero-plate relative z-10 ${flat ? "" : "page-x"} ${className}`}>
      <div className={`relative rounded-[var(--radius-sm)] border border-ink bg-bg ${flat ? "" : "mx-auto max-w-[60rem] shadow-float"}`}>
        {["top-2.5 left-2.5", "top-2.5 right-2.5", "bottom-2.5 left-2.5", "bottom-2.5 right-2.5"].map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute ${pos} size-1.5 rounded-full border border-muted`} />
        ))}
        <h2 className="sr-only">{label}</h2>
        <ul className={`grid ${four ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1 sm:grid-cols-3"}`}>
          {items.map((it, i) => {
            const edge = four
              ? `${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`
              : `${i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""}`;
            const body = (
              <>
                <span className="type-small text-muted">{it.k}</span>
                <span className={`type-num mt-1.5 leading-[1.1] font-semibold whitespace-nowrap [font-stretch:110%] ${it.v.length > 9 ? "text-[clamp(1.0625rem,0.9rem+0.7vw,1.5rem)]" : "text-[clamp(1.375rem,1rem+1.1vw,2rem)]"}`}>{it.v}</span>
                {it.note ? <span className={`type-small mt-1 ${it.href ? "text-ink underline decoration-1 underline-offset-4" : "text-muted"}`}>{it.note}</span> : null}
              </>
            );
            return (
              <li key={it.k} className={`border-line ${edge}`}>
                {it.href ? (
                  <a href={it.href} className="flex h-full min-h-11 flex-col items-center px-3 py-5 text-center transition-colors duration-150 hover:bg-surface-2 sm:py-7">
                    {body}
                  </a>
                ) : (
                  <div className="flex h-full flex-col items-center px-3 py-5 text-center sm:py-7">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
