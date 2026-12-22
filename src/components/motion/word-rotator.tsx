"use client";

import { useEffect, useRef, useState } from "react";
import { useScramble } from "@/components/motion/scramble-text";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 2600;

/**
 * Cycles through `words` every 2.6s, scrambling each one in.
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
      <span ref={ref} aria-hidden className={cn("inline-block")}>
        {first}
      </span>
    </span>
  );
}
