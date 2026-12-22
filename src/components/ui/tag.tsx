import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line-strong bg-surface px-3.5 py-1.5 font-mono text-xs text-fg-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
