import Link from "next/link";
import { LiquidBackdrop } from "@/components/background/liquid-backdrop";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/navigation";

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center pb-20 pt-[calc(var(--header-h)+2.5rem)]">
      <div className="shell grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
        <div
          data-liquid-host
          className="relative isolate flex aspect-[4/3] items-end overflow-hidden rounded-[28px] border border-line p-7 sm:p-9 lg:order-2"
        >
          <LiquidBackdrop className="-z-10" />
          <span aria-hidden className="display text-[clamp(4.5rem,14vw,10rem)] leading-none [text-shadow:0_4px_60px_rgb(0_0_0/0.35)]">
            404
          </span>
        </div>

        <div className="flex flex-col gap-8">
          <span className="eyebrow">Error 404</span>
          <h1 className="max-w-3xl text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.03em]">
            Lost in the latent space.
          </h1>
          <p className="measure text-lg leading-relaxed text-fg-muted">
            The link may be out of date, or the page was never published. Everything that does exist
            is one click away.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Button href="/" size="lg">
              Back home
            </Button>
            <Button href="/projects" variant="outline" size="lg">
              See projects
            </Button>
          </div>
          <nav aria-label="Site sections" className="pt-4">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.9375rem] font-medium text-fg-subtle transition-colors hover:text-fg"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
