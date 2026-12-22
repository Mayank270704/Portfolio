import type { CSSProperties, ReactNode } from "react";

/** Stagger index for the CSS entrance (see `[data-enter]` in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

interface PageHeaderProps {
  /** Mono label above the title, rendered as `// eyebrow`. Ignored when `breadcrumb` is given. */
  eyebrow: string;
  title: string;
  lede?: string;
  /** Small mono note on the right of the eyebrow, e.g. a count. */
  meta?: string;
  /** Replaces the eyebrow, e.g. `// projects / slug`. */
  breadcrumb?: ReactNode;
  /** Anything that belongs under the lede: meta chips, actions. */
  children?: ReactNode;
}

export function PageHeader({ eyebrow, title, lede, meta, breadcrumb, children }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden pt-[calc(var(--header-h)+4.5rem)] pb-14 sm:pt-[calc(var(--header-h)+6rem)] sm:pb-20">
      <div
        aria-hidden
        className="hairline-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(70%_80%_at_80%_0%,black,transparent)]"
      />
      <div className="shell">
        {/* CSS entrance rather than Reveal: this is above the fold and holds
            the LCP element, so it must not wait for hydration to appear. */}
        <div className="flex flex-col gap-7">
          <div data-enter style={step(0)} className="flex flex-wrap items-center gap-4">
            {breadcrumb ?? <span className="eyebrow">{eyebrow.toLowerCase()}</span>}
            {meta ? (
              <>
                <span aria-hidden className="h-px w-10 bg-line-strong" />
                <span className="label">{meta}</span>
              </>
            ) : null}
          </div>
          <h1 data-enter style={step(1)} className="max-w-5xl text-[clamp(2.25rem,5.2vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em]">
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
