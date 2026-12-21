import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

export type TimelineEntry = {
  id: string;
  /** Programme or job title. */
  title: string;
  /** Institution or organisation. */
  subtitle: string;
  period: string;
  /** Location, score, employment type: anything already joined for display. */
  meta?: string | null;
  summary?: string | null;
  highlights?: string[];
  tags?: string[];
  href?: string | null;
  /** Draws the node as pulsing: the entry that is happening now. */
  current?: boolean;
};

/**
 * Education and experience on one mint 1px line, each entry a glowing node.
 * Every optional field is omitted rather than rendered empty.
 */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative flex flex-col">
      <span
        aria-hidden
        className="absolute bottom-2 left-[5px] top-2 w-px bg-gradient-to-b from-accent/70 via-accent/30 to-transparent sm:left-[calc(10rem+2rem+5px)]"
      />
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="relative grid gap-3 pb-12 pl-9 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:pl-0"
        >
          <span
            aria-hidden
            className={cn(
              "absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border border-accent sm:left-[calc(10rem+2rem)]",
              entry.current
                ? "bg-accent shadow-[0_0_14px_rgb(125_249_196/0.9)]"
                : "bg-void shadow-[0_0_12px_rgb(125_249_196/0.5)]",
            )}
          >
            {entry.current ? (
              <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
            ) : null}
          </span>

          <p className="font-mono text-[0.8125rem] text-fg-subtle tabular sm:pt-0.5 sm:text-right">
            {entry.period}
          </p>

          <div className="flex flex-col gap-3 sm:pl-10">
            <div className="flex flex-col gap-1.5">
              <h3 className="text-xl leading-snug">
                {entry.href ? (
                  <a
                    href={entry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {entry.title}
                  </a>
                ) : (
                  entry.title
                )}
              </h3>
              <p className="text-fg-muted">{entry.subtitle}</p>
              {entry.meta ? <p className="font-mono text-xs text-accent/90">{entry.meta}</p> : null}
            </div>

            {entry.summary ? (
              <p className="measure text-[0.9375rem] leading-relaxed text-fg-muted">{entry.summary}</p>
            ) : null}

            {entry.highlights && entry.highlights.length > 0 ? (
              <ul className="flex flex-col gap-2">
                {entry.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            ) : null}

            {entry.tags && entry.tags.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {entry.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
