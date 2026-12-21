import type { ContactChannel } from "@/data/profile";

/**
 * Renders confirmed channels as large rows. An unconfirmed channel is shown as
 * a quiet, honest row rather than a link that may 404.
 */
export function ContactChannels({
  live,
  pending,
}: {
  live: ContactChannel[];
  pending: ContactChannel[];
}) {
  return (
    <ul className="border-t border-line">
      {live.map((channel) => (
        <li key={channel.id}>
          <a
            href={channel.href ?? undefined}
            {...(channel.id === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
            className="group relative flex items-center justify-between gap-6 border-b border-line py-7"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-accent/[0.05] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
            <span className="relative flex flex-col gap-1.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-4">
              <span className="font-mono text-xs text-fg-subtle">{channel.label.toLowerCase()}</span>
              <span className="break-all font-display text-xl font-medium tracking-[-0.02em] text-fg transition-colors group-hover:text-accent sm:text-[1.75rem]">
                {channel.value}
              </span>
            </span>
            <span
              aria-hidden
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg-muted transition-[transform,color,border-color,background-color] duration-500 ease-out-expo group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
            >
              →
            </span>
          </a>
        </li>
      ))}

      {pending.map((channel) => (
        <li key={channel.id} className="flex items-center justify-between gap-6 border-b border-line py-7">
          <span className="flex flex-col gap-1.5">
            <span className="font-mono text-xs text-fg-subtle">{channel.label.toLowerCase()}</span>
            <span className="font-display text-xl font-medium text-fg-subtle sm:text-[1.75rem]">
              Publishing soon
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
