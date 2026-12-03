import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  sub?: string;
  as?: "h1" | "h2";
  /**
   * center: title and line on the page's vertical axis (the few "moment" sections).
   * split: two equal halves on one baseline, the title left, the line and the action right
   * (working sections). Both are symmetric; split saves a screen of height on laptops.
   */
  align?: "center" | "split";
  children?: ReactNode;
};

export function SectionHead({ id, title, sub, as = "h2", align = "center", children }: Props) {
  const Tag = as;
  if (align === "split") {
    return (
      <div className="grid gap-x-6 gap-y-5 md:grid-cols-2 md:items-end">
        <Tag id={id} className={`${as === "h1" ? "type-h1" : "type-h2"} max-w-[18ch]`}>{title}</Tag>
        {sub || children ? (
          <div className="md:pb-1.5">
            {sub ? <p className="type-lead max-w-[46ch] text-muted">{sub}</p> : null}
            {children ? <div className={sub ? "mt-5" : ""}>{children}</div> : null}
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-[48rem] text-center">
      <Tag id={id} className={as === "h1" ? "type-h1" : "type-h2"}>{title}</Tag>
      {sub ? <p className="type-lead mx-auto mt-5 max-w-[52ch] text-muted">{sub}</p> : null}
      {children}
    </div>
  );
}
