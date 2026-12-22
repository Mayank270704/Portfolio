import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { ScrambleText } from "@/components/motion/scramble-text";
import { WordRotator } from "@/components/motion/word-rotator";
import { Portrait } from "@/components/home/portrait";
import { LiquidBackdrop } from "@/components/background/liquid-backdrop";
import { heroRotator, profile } from "@/data/profile";
import { cn } from "@/lib/utils";

/** Stagger index for the CSS entrance (see globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * The liquid hero.
 *
 * A server component: the text animates in with CSS keyframes from the first
 * paint, without waiting for hydration. The shader, the magnetic buttons and
 * the portrait are client islands that load after it.
 *
 * Content sits at the bottom left over a full-colour liquid; the only overlay
 * is a fade from the middle of the section down into the page ground.
 */
export function Hero({ portraitAvailable }: { portraitAvailable: boolean }) {
  const parts = profile.name.split(" ");
  // First and last name, one per line. The full name stays in the label.
  const lines = [parts[0], parts[parts.length - 1]].map((part) => part.toUpperCase());

  return (
    <section
      aria-label="Introduction"
      data-liquid-host
      className="relative isolate flex h-[100svh] min-h-[40rem] items-end overflow-hidden"
    >
      <LiquidBackdrop className="-z-20" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "linear-gradient(180deg, rgb(7 7 11 / 0) 50%, var(--color-void) 100%)" }}
      />

      <div
        className={cn(
          "shell relative grid w-full items-end gap-10 pb-[9vh]",
          portraitAvailable && "lg:grid-cols-[minmax(0,1fr)_auto]",
        )}
      >
        <div className="min-w-0">
          <p
            data-hero-fade
            style={step(0)}
            className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.9375rem] font-medium"
          >
            <span aria-hidden className="pulse-dot" />
            {profile.status}
          </p>

          <h1
            aria-label={profile.name}
            className="display mt-[22px] text-[clamp(3.25rem,10.5vw,10.5rem)] [text-shadow:0_4px_60px_rgb(0_0_0/0.35)]"
          >
            {lines.map((line, index) => (
              <span key={line} className="block">
                {/*
                  Scrambles in on load, 250ms apart, and again on hover. The
                  scramble is the name's whole entrance: it paints at full
                  opacity from the first frame, as the page's largest text.
                */}
                <ScrambleText text={line} delay={200 + index * 250} />
              </span>
            ))}
          </h1>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
            <p
              data-hero-fade
              style={step(1)}
              className="max-w-[35rem] text-[clamp(1.125rem,2vw,1.4375rem)] font-medium leading-snug"
            >
              AI/ML engineer building <WordRotator words={heroRotator} className="text-lime" /> that
              actually ship.
            </p>

            <div data-hero-fade style={step(2)} className="flex flex-wrap gap-3.5">
              <Magnetic>
                <Button href="#work" size="lg">
                  See my work
                  <span aria-hidden className="transition-transform duration-300 group-hover/button:translate-y-0.5">
                    ↓
                  </span>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button href="/contact" variant="outline" size="lg">
                  Hire me
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>

        {portraitAvailable ? (
          <div className="hidden w-[22rem] self-end lg:block xl:w-[25rem]">
            <Portrait available alt={`${profile.name}, ${profile.role}`} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
