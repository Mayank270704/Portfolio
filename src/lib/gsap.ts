import { gsap } from "gsap";

/**
 * GSAP core only. Nothing on the page is scroll-scrubbed any more, so
 * ScrollTrigger is not registered, and every caller imports this module
 * lazily (`await import("@/lib/gsap")`) so it never sits on the critical path.
 */
if (typeof window !== "undefined") {
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
}

export { gsap };
