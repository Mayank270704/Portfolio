"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { homeItem, navigation } from "@/data/navigation";
import { liveContactChannels, profile } from "@/data/profile";
import { useActiveRoute } from "@/hooks/use-active-route";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

const items = [homeItem, ...navigation];

/**
 * Full-screen slide-out menu.
 *
 * It stays mounted so it can slide out as well as in: closed, it is
 * `invisible` and `inert`, which takes it out of the tab order and the
 * accessibility tree just as `hidden` would.
 */
export function MobileNav({ open, onClose }: MobileNavProps) {
  const isActive = useActiveRoute();
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  // Slide in and out.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    // Nothing to animate on the first render: the panel starts closed.
    if (first.current) {
      first.current = false;
      if (!open) return;
    }

    const links = panel.querySelectorAll("[data-menu-item]");
    gsap.killTweensOf([panel, ...links]);

    if (reduced) {
      gsap.set(panel, { xPercent: 0, visibility: open ? "visible" : "hidden" });
      gsap.set(links, { opacity: 1, y: 0 });
      return;
    }

    if (open) {
      gsap.set(panel, { visibility: "visible" });
      gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.7, ease: "expo.out" });
      gsap.fromTo(
        links,
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.04, delay: 0.15, ease: "power3.out" },
      );
    } else {
      gsap.to(panel, {
        xPercent: 100,
        duration: 0.5,
        ease: "power3.in",
        onComplete: () => {
          gsap.set(panel, { visibility: "hidden" });
        },
      });
    }
  }, [open, reduced]);

  // Focus, scroll lock, Escape, and the focus trap while open.
  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const firstEl = focusable[0];
      const lastEl = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };

    // The menu is mobile-only; widening the window past it closes it.
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => {
      if (wide.matches) onClose();
    };

    const previous = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      previous?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-navigation"
      ref={panelRef}
      inert={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="invisible fixed inset-0 z-50 flex flex-col overflow-hidden bg-void md:hidden"
    >
      <div
        aria-hidden
        className="hairline-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(80%_60%_at_100%_0%,black,transparent)]"
      />

      <div className="shell relative flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <span className="label">{"// menu"}</span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-fg-muted transition-colors hover:border-accent/60 hover:text-fg"
        >
          <span aria-hidden className="relative block h-4 w-4">
            <span className="absolute left-0 top-1/2 block h-px w-4 rotate-45 bg-current" />
            <span className="absolute left-0 top-1/2 block h-px w-4 -rotate-45 bg-current" />
          </span>
        </button>
      </div>

      <nav
        aria-label="Mobile"
        className="shell relative flex flex-1 flex-col justify-center overflow-y-auto pb-10"
      >
        <ul className="flex flex-col">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href} data-menu-item>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className="group flex items-baseline gap-5 border-b border-line py-4"
                >
                  <span className="font-mono text-xs text-fg-subtle">{item.index}</span>
                  <span
                    className={cn(
                      "font-display text-[2rem] font-medium leading-none tracking-tight transition-colors",
                      active ? "text-accent" : "text-fg group-hover:text-accent",
                    )}
                  >
                    {item.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div data-menu-item className="mt-10 flex flex-col gap-4">
          <p className="max-w-xs text-sm leading-relaxed text-fg-muted">{profile.availability}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {liveContactChannels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href ?? undefined}
                  {...(channel.id === "email"
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="font-mono text-[0.8125rem] lowercase text-accent hover:text-accent-bright"
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
