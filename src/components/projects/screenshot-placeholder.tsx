import { cn } from "@/lib/utils";

/**
 * Stands where a screenshot will go. Reads as a deliberate frame, not a broken
 * image: hairline grid, a faint node motif, and a plain label. Replace it by
 * adding `image` or `gallery` entries to the project in `src/data/projects.ts`.
 */
export function ScreenshotPlaceholder({
  label,
  className,
  aspect = "aspect-[16/9]",
}: {
  label: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <figure
      className={cn(
        "edge-highlight relative overflow-hidden rounded-3xl border border-line bg-surface",
        aspect,
        className,
      )}
    >
      <div
        aria-hidden
        className="hairline-grid absolute inset-0 [mask-image:radial-gradient(80%_80%_at_50%_50%,black,transparent)]"
      />
      <svg
        aria-hidden
        viewBox="0 0 200 100"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-40"
      >
        <g stroke="rgb(125 249 196 / 0.35)" strokeWidth="0.3" fill="none">
          <path d="M30 70 L70 40 L110 55 L150 30 L175 60 M70 40 L95 20 L150 30 M110 55 L130 80 L175 60" />
        </g>
        <g fill="rgb(125 249 196 / 0.7)">
          {[
            [30, 70],
            [70, 40],
            [110, 55],
            [150, 30],
            [175, 60],
            [95, 20],
            [130, 80],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1" />
          ))}
        </g>
      </svg>
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-5 font-mono text-xs text-fg-subtle">
        <span>{label}</span>
        <span>screenshot coming soon</span>
      </figcaption>
    </figure>
  );
}
