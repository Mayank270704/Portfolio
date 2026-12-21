"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The email as one large mint link, plus a button that copies it. The link
 * works on its own; the copy button is for people without a mail client set up.
 */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
      <a
        href={`mailto:${email}`}
        className="group relative w-fit break-all font-display text-[clamp(1.5rem,4.6vw,3.5rem)] font-medium leading-tight tracking-[-0.03em] text-accent transition-colors hover:text-accent-bright"
      >
        {email}
        <span
          aria-hidden
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-x-100"
        />
      </a>

      <button
        type="button"
        onClick={copy}
        className={cn(
          "inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-full border px-4 font-mono text-[0.8125rem] transition-colors duration-300",
          state === "copied"
            ? "border-accent bg-accent text-on-accent"
            : "border-line-strong text-fg-muted hover:border-accent/60 hover:text-accent",
        )}
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.6">
          {state === "copied" ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <>
              <rect x="8" y="8" width="12" height="12" rx="2.5" />
              <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
            </>
          )}
        </svg>
        {state === "copied" ? "copied" : state === "failed" ? "copy failed" : "copy email"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied to clipboard" : state === "failed" ? "Could not copy the email address" : ""}
      </span>
    </div>
  );
}
