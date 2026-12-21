import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { Portrait } from "@/components/home/portrait";
import { NeuralField } from "@/components/background/neural-field";
import { profile } from "@/data/profile";

/** Stagger index for the CSS entrance (see globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * The neural hero.
 *
 * A server component: the entrance is CSS keyframes, so the text animates from
 * the first paint without waiting for hydration. The interactive parts (the
 * field, the magnetic button, the portrait) are client islands.
 *
 * The network fills the section and reacts to the cursor; the content sits on
 * top with `pointer-events: none` (buttons excepted), so the pointer reaches
 * the field everywhere except where there is something to click.
 */
export function Hero({ portraitAvailable }: { portraitAvailable: boolean }) {
  const words = profile.name.split(" ");

  return (
    <section
      aria-label="Introduction"
      className="relative isolate flex h-[min(100svh,860px)] min-h-[37rem] flex-col overflow-hidden"
    >
      <NeuralField className="absolute inset-0 -z-30 h-full w-full" />

      {/* Keeps the text side readable while the network stays vivid on the right. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 30% 60%, transparent 0%, #07090cd9 75%), linear-gradient(to right, #07090cb3, transparent 55%)",
        }}
      />
      {/* Fades the field into the page so the hero has no bottom edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-void"
      />

      <div className="shell pointer-events-none relative grid flex-1 items-center gap-10 pt-[var(--header-h)] lg:grid-cols-[1.3fr_0.7fr]">
        <div className="flex flex-col gap-7 sm:gap-8">
          <p
            data-hero-fade
            style={step(0)}
            className="flex items-center gap-3 font-mono text-[0.8125rem] text-accent"
          >
            <span aria-hidden className="pulse-dot" />
            {profile.status}
          </p>

          <h1 className="display max-w-[11ch] text-[clamp(3.5rem,8vw,6.5rem)]">
            {words.map((word, index) => (
              <span key={word}>
                <span data-hero-word style={step(index)} className="inline-block">
                  {word}
                </span>
                {index < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <p
            data-hero-fade
            style={step(1)}
            className="max-w-[34rem] text-lg leading-relaxed text-fg-muted sm:text-[1.375rem] sm:leading-[1.5]"
          >
            {profile.role}. {profile.positioning}
          </p>

          <div data-hero-fade style={step(2)} className="flex flex-wrap items-center gap-3 pt-1">
            <Magnetic>
              <Button href="#work" size="lg" className="pointer-events-auto">
                See selected work
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover/button:translate-y-0.5"
                >
                  ↓
                </span>
              </Button>
            </Magnetic>
            <Button href="/contact" variant="outline" size="lg" className="pointer-events-auto">
              Get in touch
            </Button>
          </div>
        </div>

        {portraitAvailable ? (
          <div className="relative hidden self-end lg:block">
            <Portrait available alt={`${profile.name}, ${profile.role}`} />
          </div>
        ) : null}
      </div>

      <p
        aria-hidden
        className="shell pointer-events-none absolute inset-x-0 bottom-6 hidden justify-end font-mono text-xs text-fg-subtle pointer-fine:flex"
      >
        nodes react to your cursor
      </p>
    </section>
  );
}
