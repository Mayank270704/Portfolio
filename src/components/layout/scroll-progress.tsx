/**
 * A 3px gradient bar across the top of the viewport, filled to the scroll
 * position. SmoothScroll writes `--scroll-progress` (0 to 1) on :root; this
 * only reads it, so it needs no JavaScript of its own.
 */
export function ScrollProgress() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      style={{ background: "var(--grad)", transform: "scaleX(var(--scroll-progress, 0))" }}
    />
  );
}
