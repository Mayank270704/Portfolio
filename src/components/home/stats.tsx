import { CountUp } from "@/components/motion/count-up";
import { cn } from "@/lib/utils";

export type Stat = {
  /** A whole number counts up from 0; anything else is shown as is. */
  value: number | string;
  label: string;
};

/** Lime, coral, blue, then plain. */
const COLORS = ["text-lime", "text-coral", "text-blue", "text-fg"];

/**
 * Four figures, each on a 2px rule: four across on desktop, two by two on
 * phones. Numbers count up the first time they scroll into view.
 */
export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section aria-label="At a glance" className="shell">
      <dl className="grid grid-cols-2 gap-5 pb-10 pt-24 lg:grid-cols-4">
        {stats.map((stat, index) => (
          // Label first in the DOM (dt before dd), number first on screen.
          <div key={stat.label} className="flex flex-col-reverse justify-end gap-2 border-t-2 border-line pt-[18px]">
            <dt className="text-fg-muted">{stat.label}</dt>
            <dd
              className={cn(
                "font-display text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-none tabular",
                COLORS[index % COLORS.length],
              )}
            >
              <CountUp value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
