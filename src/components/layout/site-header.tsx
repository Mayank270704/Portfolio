"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerNavigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { MobileNav } from "@/components/layout/mobile-nav";
import { useActiveRoute } from "@/hooks/use-active-route";
import { cn } from "@/lib/utils";

/**
 * A transparent fixed bar drawn in white with `mix-blend-mode: difference`:
 * it inverts whatever scrolls under it, so it stays readable over the liquid,
 * over light content and over the ground without a background of its own.
 *
 * The blend only works if the blended element is the fixed layer itself, so
 * the mobile menu is rendered beside it rather than inside it (inside, the
 * full-screen panel would be inverted too).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isActive = useActiveRoute();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="flex h-[var(--header-h)] items-center justify-between gap-6 px-5 sm:px-7">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            aria-label={`${profile.name}, home`}
            className="pointer-events-auto font-display text-xl font-bold tracking-tight"
          >
            {profile.initials}
          </Link>

          <nav aria-label="Primary" className="pointer-events-auto hidden md:block">
            <ul className="flex items-center gap-[26px]">
              {headerNavigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative py-2 font-medium after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-300",
                        active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                      )}
                    >
                      {item.short}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/50 md:hidden"
          >
            <span aria-hidden className="flex flex-col items-end gap-[5px]">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-2.5 bg-current" />
            </span>
          </button>
        </div>
      </header>

      <MobileNav open={open} onClose={() => setOpen(false)} />
    </>
  );
}
