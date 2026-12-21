import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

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
        <Reveal className="flex flex-col gap-7">
          <div data-reveal className="flex flex-wrap items-center gap-4">
            {breadcrumb ?? <span className="eyebrow">{eyebrow.toLowerCase()}</span>}
            {meta ? (
              <>
                <span aria-hidden className="h-px w-10 bg-line-strong" />
                <span className="label">{meta}</span>
              </>
            ) : null}
          </div>
          <h1 data-reveal className="display max-w-5xl text-[clamp(2.75rem,6.5vw,5.5rem)]">
            {title}
          </h1>
          {lede ? (
            <p data-reveal className="measure text-lg leading-relaxed text-fg-muted sm:text-xl">
              {lede}
            </p>
          ) : null}
          {children ? <div data-reveal>{children}</div> : null}
        </Reveal>
      </div>
    </header>
  );
}
