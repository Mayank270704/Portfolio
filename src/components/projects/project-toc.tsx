"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type TocItem = { id: string; label: string };

/**
 * Sticky contents for a case study. Highlights the section currently being
 * read, using one IntersectionObserver over the section headings.
 */
export function ProjectToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => node !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A band across the upper third of the viewport counts as "reading".
      { rootMargin: "-20% 0px -65% 0px" },
    );

    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="flex flex-col gap-4">
      <span className="label">{"// contents"}</span>
      <ol className="flex flex-col border-l border-line">
        {items.map((item, index) => {
          const current = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "-ml-px flex items-baseline gap-3 border-l py-2 pl-4 font-mono text-[0.8125rem] transition-colors duration-300",
                  current
                    ? "border-accent text-accent"
                    : "border-transparent text-fg-subtle hover:text-fg",
                )}
              >
                <span className="text-xs opacity-70">{String(index + 1).padStart(2, "0")}</span>
                {item.label.toLowerCase()}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
