import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { LiquidBand } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { CopyEmail } from "@/components/contact/copy-email";
import { liveContactChannels, primaryEmail, profile } from "@/data/profile";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: profile.availability,
  path: "/contact",
});

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** No form: nothing here is wired to a backend, so every line goes direct. */
export default function ContactPage() {
  const social = liveContactChannels.filter((channel) => channel.id !== "email" && channel.href);

  return (
    <section
      aria-labelledby="contact-heading"
      className="relative isolate pb-24 pt-[calc(var(--header-h)+4.5rem)] sm:pb-32 sm:pt-[calc(var(--header-h)+6rem)]"
    >
      <LiquidBand />

      <div className="shell">
        {/* Above the fold: CSS entrance, so the headline never waits on hydration. */}
        <div className="flex flex-col gap-9">
          <p
            data-enter
            style={step(0)}
            className="glass inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-2 text-[0.9375rem] font-medium"
          >
            <span aria-hidden className="pulse-dot" />
            {profile.status}
          </p>
          <h1 id="contact-heading" data-enter style={step(1)} data-cursor="grow" className="big-cta w-fit">
            Let&apos;s talk
          </h1>
          <p data-enter style={step(2)} className="measure text-lg leading-relaxed text-fg-muted sm:text-xl">
            {profile.availability} The quickest way to reach me is email; I read everything.
          </p>
          {primaryEmail ? (
            <div data-enter style={step(3)}>
              <CopyEmail email={primaryEmail} />
            </div>
          ) : null}
          {social.length > 0 ? (
            <ul data-enter style={step(4)} aria-label="Elsewhere" className="flex flex-wrap gap-3.5 pt-2">
              {social.map((channel, index) => (
                <li key={channel.id}>
                  <Magnetic>
                    <Button
                      href={channel.href!}
                      external
                      size="lg"
                      variant={index === 0 ? "primary" : "outline"}
                    >
                      {channel.label} <span aria-hidden>↗</span>
                    </Button>
                  </Magnetic>
                </li>
              ))}
            </ul>
          ) : null}
          {profile.location ? <p className="label">Based in {profile.location}</p> : null}
        </div>
      </div>
    </section>
  );
}
