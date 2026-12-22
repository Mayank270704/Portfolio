import { Marquee } from "@/components/motion/marquee";
import { skillCategories } from "@/data/skills";
import { TECH_LABELS } from "@/data/tech";
import { cn } from "@/lib/utils";

/** Every third word: blue fill, then outline, then coral fill. */
const STYLES = ["text-blue", "outline-text", "text-coral"];

/**
 * The skills from the resume as one moving line under the hero, speeding up
 * as the page scrolls. Decorative (hidden from screen readers): the same
 * list is on /skills and in the About page.
 */
export function SkillsMarquee() {
  const words = skillCategories
    .filter((category) => category.id !== "tools")
    .flatMap((category) => category.items)
    .map((name) => TECH_LABELS[name] ?? name);

  return (
    <div className="border-y border-line bg-void py-[26px]">
      <Marquee>
        {words.map((word, index) => (
          <span
            key={word}
            className="flex items-center font-display text-[clamp(1.75rem,4vw,3.375rem)] font-bold whitespace-nowrap"
          >
            <span className={cn("px-7", STYLES[index % STYLES.length])}>{word}</span>
            <span className="text-fg-subtle">✦</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
