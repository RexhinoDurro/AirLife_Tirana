import { useId } from "react";

type LogoProps = { className?: string; tone?: "light" | "dark"; title?: string; tagline?: boolean };

/* Their blue, sampled from the round AIR LIFE TIRANA badge (Apr 2026); same value as --c-accent. */
const BLUE = "#1257a3";

/*
 * The 2026 mark: three air lines that end in curls (the top two curl up, the bottom one down),
 * each with a blade-shaped tip on the left and a flat cut at the end of the curl. Fitted to the
 * Instagram graphics, then cleaned up: one stroke weight, line pitch 18:7.6, curls ending at 9 o'clock.
 * Drawn 40 units tall with its top-left at 0,0.
 */
const ICON = "M6 14.43H27.14A7.22 7.22 0 1 0 19.92 7.22H22.9A4.24 4.24 0 1 1 27.14 11.45H9.84C7.73 11.45 6.96 13.69 6 14.43ZM0 20.33C0.4 20.62 0.72 21.49 1.61 21.49H45.18A8.71 8.71 0 1 0 36.47 12.78H39.45A5.73 5.73 0 1 1 45.18 18.51H2.55C1.15 18.51 0.64 19.87 0 20.33ZM5.65 25.57H37.33A7.22 7.22 0 1 1 30.12 32.78H33.1A4.24 4.24 0 1 0 37.33 28.55H10.27C7.73 28.55 6.8 26.31 5.65 25.57Z";

/* AIR LIFE in Montserrat Bold (SIL OFL 1.1) as outlines: the closest free match to the 2026 wordmark
   (measured on the graphics: 96% width, tracking -0.02 em). Cap height 24.8, cap top at 0,0. */
const WORD = "M0 24.8 10.61 0H16.05L26.7 24.8H20.92L12.21 2.91H14.39L5.65 24.8ZM5.31 19.49 6.77 15.13H19.01L20.51 19.49ZM28.47 24.8V0H33.98V24.8ZM38.92 24.8V0H49.09Q54.06 0 56.81 2.39Q59.57 4.78 59.57 9Q59.57 11.76 58.31 13.76Q57.05 15.77 54.74 16.83Q52.43 17.89 49.23 17.89H41.98L44.43 15.38V24.8ZM54.06 24.8 48.11 15.8H53.99L60.01 24.8ZM44.43 16.01 41.98 13.32H48.92Q51.47 13.32 52.73 12.17Q53.99 11.02 53.99 9Q53.99 6.94 52.73 5.81Q51.47 4.68 48.92 4.68H41.98L44.43 1.95ZM72.13 24.8V0H77.64V20.12H89.58V24.8ZM91.97 24.8V0H97.48V24.8ZM102.42 24.8V0H120.41V4.61H107.93V24.8ZM107.52 15.77V11.16H118.94V15.77ZM123.44 24.8V0H141.43V4.61H128.92V20.19H141.88V24.8ZM128.51 14.45V9.99H139.97V14.45Z";

/* TIRANA in Montserrat SemiBold, 96% width, tracking +0.34 em, centred under AIR LIFE as on the
   graphics. Already placed in the footer lockup's coordinates. */
const CITY = "M133.73 56V44.5H129.39V42.36H140.5V44.5H136.16V56ZM148.68 56V42.36H151.11V56ZM161 56V42.36H166.37Q168.99 42.36 170.48 43.65Q171.96 44.93 171.96 47.21Q171.96 48.71 171.29 49.79Q170.62 50.87 169.37 51.45Q168.13 52.02 166.39 52.02H162.35L163.43 50.87V56ZM169.57 56 166.26 51.05H168.86L172.19 56ZM163.43 51.15 162.35 49.94H166.28Q167.89 49.94 168.7 49.22Q169.51 48.5 169.51 47.21Q169.51 45.91 168.7 45.2Q167.89 44.5 166.28 44.5H162.35L163.43 43.26ZM179.18 56 185.07 42.36H187.46L193.38 56H190.83L185.76 43.7H186.73L181.68 56ZM181.89 52.84 182.54 50.86H189.62L190.27 52.84ZM201.39 56V42.36H203.39L211.61 52.86H210.61V42.36H213.03V56H211.03L202.81 45.5H203.81V56ZM221.04 56 226.94 42.36H229.33L235.24 56H232.7L227.63 43.7H228.6L223.55 56ZM223.76 52.84 224.41 50.86H231.48L232.14 52.84Z";

/**
 * AIR LIFE logo, 2026 identity: the wind-swirl mark with AIR LIFE in a bold geometric sans and
 * TIRANA spaced below, white on blue on all their 2026 graphics. On the white site it is drawn in
 * their blue; tone="light" makes it all white for blue or dark backgrounds.
 * - Default (header): swirl + AIR LIFE on one line. TIRANA is left out here because at the 22 px
 *   mobile header height it would be about 5 px tall and unreadable.
 * - tagline (footer, e.g. h-12): swirl + AIR LIFE with TIRANA spaced under it.
 * TODO(client): this is redrawn from their social graphics (Instagram, 2026); replace it with the
 * original logo file (SVG/AI/PDF) when the client supplies it. The older house-icon logo from the
 * 2023 shop sign is kept at /home/claude/airlife/brand/logo-house-2023.tsx.
 */
export function Logo({ className, tone = "dark", title = "AIR LIFE", tagline = false }: LogoProps) {
  const fill = tone === "light" ? "#ffffff" : BLUE;
  // Unique title id per instance (the header and footer both render the logo).
  const titleId = `al-logo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox={tagline ? "0 0 275.75 56" : "0 0 206.96 40"}
      className={className}
      role="img"
      aria-labelledby={titleId}
      fill={fill}
    >
      <title id={titleId}>{title}</title>
      {tagline ? (
        <>
          <path d={ICON} transform="scale(1.4)" />
          <path d={WORD} transform="matrix(1.3172 0 0 1.3172 88.875 0)" />
          <path d={CITY} />
        </>
      ) : (
        <>
          <path d={ICON} />
          <path d={WORD} transform="translate(65.082 7.6)" />
        </>
      )}
    </svg>
  );
}
