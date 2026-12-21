import Link from "next/link";
import { NeuralField } from "@/components/background/neural-field";
import { Button } from "@/components/ui/button";
import { navigation } from "@/data/navigation";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--header-h)+3rem)]">
      <NeuralField className="absolute inset-0 -z-20 h-full w-full" density={14000} maxNodes={90} />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(ellipse at 30% 55%, #07090cf2 0%, #07090cb3 45%, transparent 80%)" }}
      />

      <div className="shell pointer-events-none flex flex-col gap-8">
        <span className="font-mono text-[0.8125rem] text-accent">{"// error 404"}</span>
        <h1 className="display max-w-3xl text-[clamp(2.75rem,7vw,5.5rem)]">
          This node isn&apos;t connected.
        </h1>
        <p className="measure text-lg leading-relaxed text-fg-muted">
          The link may be out of date, or the page was never published. Everything that does exist is
          one hop away.
        </p>
        <div className="pointer-events-auto flex flex-wrap gap-3">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/projects" variant="outline" size="lg">
            See projects
          </Button>
        </div>
        <nav aria-label="Site sections" className="pointer-events-auto pt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-mono text-[0.8125rem] lowercase text-fg-subtle transition-colors hover:text-accent"
                >
                  /{item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
