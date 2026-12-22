"use client";

import { useCallback, useEffect, useRef, useState, type ElementType } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$*+";
const TICK_MS = 35;
/** Ticks per resolved letter. */
const TICKS_PER_LETTER = 3;

/** The element's single text node, created if it has none. */
function textNodeOf(element: HTMLElement): Text {
  const first = element.firstChild;
  if (first instanceof Text && element.childNodes.length === 1) return first;
  element.textContent = "";
  return element.appendChild(document.createTextNode(""));
}

/**
 * Resolves random glyphs into `finalText`, left to right, one letter every
 * three 35ms ticks. Returns a function that starts (or restarts) the effect on
 * the element in `ref`. A no-op with reduced motion on.
 *
 * The text is written straight to the DOM node, never through React state, so
 * a scramble costs no re-renders. It edits the existing text node in place
 * rather than replacing it: a fresh node every tick would count as new content
 * to the browser, and push the page's Largest Contentful Paint back to the end
 * of the scramble.
 */
export function useScramble(ref: React.RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion();
  const timer = useRef(0);

  const stop = useCallback(() => {
    window.clearInterval(timer.current);
    timer.current = 0;
  }, []);

  const run = useCallback(
    (finalText: string) => {
      const element = ref.current;
      if (!element) return;
      stop();
      const node = textNodeOf(element);
      if (reduced) {
        node.data = finalText;
        return;
      }
      let tick = 0;
      timer.current = window.setInterval(() => {
        const resolved = tick / TICKS_PER_LETTER;
        node.data = Array.from(finalText, (char, index) =>
          index < resolved || char === " " ? char : GLYPHS[(Math.random() * GLYPHS.length) | 0],
        ).join("");
        tick += 1;
        if (tick > finalText.length * TICKS_PER_LETTER) {
          stop();
          node.data = finalText;
        }
      }, TICK_MS);
    },
    [ref, reduced, stop],
  );

  useEffect(() => stop, [stop]);

  return run;
}

interface ScrambleTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Delay before the scramble that plays on mount, in ms. */
  delay?: number;
  /** Scramble again whenever the pointer enters. */
  hover?: boolean;
}

/**
 * Text that scrambles into place on mount and, optionally, on hover.
 *
 * The server renders the final text, so there is nothing to wait for and no
 * layout shift; `min-width` in `ch` keeps a narrow glyph from pulling the line
 * in mid-scramble.
 */
export function ScrambleText({ text, as: Tag = "span", className, delay = 0, hover = true }: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const scramble = useScramble(ref);
  // React renders the text once; after that the DOM node is driven directly.
  const [initial] = useState(text);

  useEffect(() => {
    const id = window.setTimeout(() => scramble(text), delay);
    return () => window.clearTimeout(id);
  }, [scramble, text, delay]);

  return (
    <Tag
      ref={ref}
      className={cn("inline-block", className)}
      style={{ minWidth: `${text.length}ch` }}
      onPointerEnter={hover ? () => scramble(text) : undefined}
    >
      {initial}
    </Tag>
  );
}
