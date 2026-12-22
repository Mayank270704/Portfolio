"use client";

import { useEffect, useRef, useState } from "react";
import { useScramble } from "@/components/motion/scramble-text";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const INTERVAL_MS = 2600;

/**
 * Cycles through `words` every 2.6s, scrambling each one in.
 *
 * Every word is laid out invisibly in the same grid cell, so the slot is
 * always as wide as the longest one and the sentence around it never reflows
 * (a reflow here moved the whole bottom-anchored hero and counted as layout
 * shift). The visible word sits on top, out of flow, so a wide scramble glyph
 * can't widen the slot either.
 *
 * Screen readers get the first word as plain text; the cycling copy is
 * hidden from them so the sentence isn't re-announced every few seconds.
 * With reduced motion on, the first word simply stays.
 */
export function WordRotator({ words, className }: { words: string[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const scramble = useScramble(ref);
  const reduced = useReducedMotion();
  const [first] = useState(words[0]);

  useEffect(() => {
    if (reduced || words.length < 2) return;
    let index = 0;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      index = (index + 1) % words.length;
      scramble(words[index]);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduced, scramble, words]);

  return (
    <span className={className}>
      <span className="sr-only">{first}</span>
      <span aria-hidden className="relative inline-grid whitespace-nowrap align-baseline">
        {words.map((word) => (
          <span key={word} className="invisible [grid-area:1/1]">
            {word}
          </span>
        ))}
        <span ref={ref} className="absolute top-0 left-0">
          {first}
        </span>
      </span>
    </span>
  );
}
