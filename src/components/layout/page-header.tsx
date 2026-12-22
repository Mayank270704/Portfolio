import type { CSSProperties, ReactNode } from "react";

/** Stagger index for the CSS entrance (see `[data-enter]` in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

interface PageHeaderProps {
  /** Short line above the title. Ignored when `breadcrumb` is given. */
  eyebrow: string;
  title: string;
  lede?: string;
  /** Small note beside the eyebrow, e.g. a count. */
  meta?: string;
  /** Replaces the eyebrow, e.g. `Projects / RAG`. */
  breadcrumb?: ReactNode;
  /**
   * Colour of the liquid band behind the title (a case study passes its
   * project colour). Without one the band is the site's blue and coral.
   */
  tint?: string;
  /** Anything that belongs under the lede: meta chips, actions. */
  children?: ReactNode;
}

/**
 * A still, CSS-only cousin of the home hero's liquid: two soft blobs up in
 * the top right, blurred, fading into the ground well before the text so the
 * title and lede always sit on dark.
 */
export function LiquidBand({ tint }: { tint?: string }) {
  const first = tint ?? "#3d5afe";
  const second = tint ? `color-mix(in oklab, ${tint} 55%, #3d5afe)` : "#ff5a36";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute -right-[10%] -top-[30%] h-[120%] w-[75%] opacity-60 blur-[60px]"
        style={{
          background: `radial-gradient(circle at 35% 45%, ${first}, transparent 55%), radial-gradient(circle at 75% 65%, ${second}, transparent 50%)`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, transparent 35%, var(--color-void) 100%)" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(90deg, var(--color-void) 0%, rgb(7 7 11 / 0.7) 40%, transparent 75%)" }}
      />
    </div>
  );
}

export function PageHeader({ eyebrow, title, lede, meta, breadcrumb, tint, children }: PageHeaderProps) {
  return (
    <header className="relative isolate pb-14 pt-[calc(var(--header-h)+4.5rem)] sm:pb-20 sm:pt-[calc(var(--header-h)+6rem)]">
      <LiquidBand tint={tint} />
      <div className="shell">
        {/* CSS entrance rather than Reveal: this is above the fold and holds
            the LCP element, so it must not wait for hydration to appear. */}
        <div className="flex flex-col gap-7">
          <div data-enter style={step(0)} className="flex flex-wrap items-center gap-4">
            {breadcrumb ?? <span className="eyebrow">{eyebrow}</span>}
            {meta ? (
              <>
                <span aria-hidden className="h-px w-10 bg-line-strong" />
                <span className="label">{meta}</span>
              </>
            ) : null}
          </div>
          <h1
            data-enter
            style={step(1)}
            className="max-w-5xl text-[clamp(2.25rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]"
          >
            {title}
          </h1>
          {lede ? (
            <p data-enter style={step(2)} className="measure text-lg leading-relaxed text-fg-muted sm:text-xl">
              {lede}
            </p>
          ) : null}
          {children ? (
            <div data-enter style={step(3)}>
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
