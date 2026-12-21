import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { liveContactChannels, profile } from "@/data/profile";

/** The ending: one large panel, one line, and the direct ways to reach me. */
export function ContactCta() {
  return (
    <section aria-labelledby="cta-heading" className="relative py-20 sm:py-24 lg:py-[7.5rem]">
      <div className="shell">
        <Reveal>
          <div
            data-reveal
            className="relative isolate overflow-hidden rounded-[1.75rem] border border-line px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20"
            style={{ background: "linear-gradient(160deg, #0c1116 0%, #07090c 70%)" }}
          >
            <div
              aria-hidden
              className="hairline-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(60%_80%_at_100%_100%,black,transparent)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-1/2 -right-1/4 -z-10 h-full w-3/4 rounded-full"
              style={{
                background: "radial-gradient(closest-side, rgb(var(--glow-accent) / 0.14), transparent)",
              }}
            />

            <div className="grid gap-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
              <div className="flex flex-col gap-7">
                <span className="eyebrow">contact</span>
                <h2 id="cta-heading" className="display max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)]">
                  Let&apos;s build something intelligent.
                </h2>
                <p className="measure text-base leading-relaxed text-fg-muted sm:text-lg">
                  {profile.availability}
                </p>
                <div>
                  <Link
                    href="/contact"
                    className="group inline-flex h-13 items-center gap-2 rounded-full bg-accent px-7 text-[0.9375rem] font-medium text-on-accent transition-[background-color,box-shadow] duration-300 hover:bg-accent-bright hover:shadow-[var(--shadow-accent)]"
                  >
                    Get in touch
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>

              <ul className="flex flex-col border-t border-line">
                {liveContactChannels.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.href ?? undefined}
                      {...(channel.id === "email"
                        ? {}
                        : { target: "_blank", rel: "noopener noreferrer" })}
                      className="group flex items-center justify-between gap-4 border-b border-line py-4 font-mono text-sm text-fg-muted transition-colors hover:text-accent"
                    >
                      <span>{channel.label.toLowerCase()}</span>
                      <span
                        aria-hidden
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
