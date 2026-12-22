import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { liveContactChannels } from "@/data/profile";

/** GitHub leads, as the primary pill; the rest follow as glass pills. */
const ORDER = ["github", "linkedin", "email"];

/**
 * The ending: one small line, a giant outlined "Let's talk" that fills with
 * the gradient on hover or focus, and the direct ways to reach me.
 */
export function ContactCta() {
  const channels = ORDER.map((id) => liveContactChannels.find((channel) => channel.id === id)).filter(
    (channel): channel is NonNullable<typeof channel> => Boolean(channel?.href),
  );

  return (
    <section aria-labelledby="cta-heading" className="pb-[70px] pt-[150px] text-center">
      <Reveal className="shell">
        <p data-reveal className="font-semibold text-fg-muted">
          Got a role, a project or an idea?
        </p>
        <h2 id="cta-heading" data-reveal className="mb-[34px] mt-5">
          <Link href="/contact" data-cursor="grow" className="big-cta">
            Let&apos;s talk
          </Link>
        </h2>
        <ul data-reveal className="flex flex-wrap justify-center gap-3.5">
          {channels.map((channel, index) => {
            const external = channel.id !== "email";
            return (
              <li key={channel.id}>
                <Magnetic>
                  <Button
                    href={channel.href!}
                    external={external}
                    variant={index === 0 ? "primary" : "outline"}
                    size="lg"
                  >
                    {channel.label}
                    {external ? <span aria-hidden>↗</span> : null}
                  </Button>
                </Magnetic>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
