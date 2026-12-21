"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerNavigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { MobileNav } from "@/components/layout/mobile-nav";
import { useActiveRoute } from "@/hooks/use-active-route";
import { cn } from "@/lib/utils";

/** Past this many pixels the header picks up its glass background. */
const SCROLLED_AT = 40;

export function SiteHeader() {
  const pathname = usePathname();
  const isActive = useActiveRoute();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      setScrolled(window.scrollY > SCROLLED_AT);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled
            ? "border-line bg-void/70 backdrop-blur-[12px]"
            : "border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            aria-label={`${profile.name}, home`}
            className="group flex items-center gap-1.5"
          >
            <span className="font-display text-xl font-bold tracking-tight text-fg">
              {profile.initials}
            </span>
            <span
              aria-hidden
              className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgb(125_249_196/0.8)] transition-transform duration-500 group-hover:scale-150"
            />
          </Link>

          <div className="flex items-center gap-2 sm:gap-6">
            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center gap-1">
                {headerNavigation.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative rounded-full px-3 py-2 font-mono text-[0.8125rem] transition-colors duration-300",
                          active ? "text-accent" : "text-fg-muted hover:text-fg",
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "mr-1 text-accent transition-opacity duration-300",
                            active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                          )}
                        >
                          /
                        </span>
                        {item.short}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className="hidden h-9 items-center rounded-full bg-accent px-4 font-mono text-[0.8125rem] font-medium text-on-accent transition-[background-color,box-shadow] duration-300 hover:bg-accent-bright hover:shadow-[var(--shadow-accent)] sm:inline-flex"
            >
              contact
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-fg-muted transition-colors hover:border-accent/60 hover:text-fg md:hidden"
            >
              <span aria-hidden className="flex flex-col items-end gap-[5px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-2.5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <div
        aria-hidden
        className="h-px origin-left bg-accent/70"
        style={{ transform: "scaleX(var(--scroll-progress, 0))" }}
      />

      <MobileNav open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
