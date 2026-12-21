import Link from "next/link";
import { navigation } from "@/data/navigation";
import { liveContactChannels, profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line">
      <div className="shell flex flex-col gap-12 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex max-w-sm flex-col gap-4">
            <Link href="/" className="flex items-center gap-1.5" aria-label={`${profile.name}, home`}>
              <span className="font-display text-xl font-bold tracking-tight">{profile.initials}</span>
              <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
            </Link>
            <p className="text-sm leading-relaxed text-fg-muted">{profile.availability}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-mono text-[0.8125rem] lowercase text-fg-muted transition-colors hover:text-accent"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-6 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            &copy; {new Date().getFullYear()} {profile.name} · built with next.js
          </p>
          <ul className="flex flex-wrap gap-6">
            {liveContactChannels.map((channel) => (
              <li key={channel.id}>
                <a
                  href={channel.href ?? undefined}
                  {...(channel.id === "email"
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="font-mono text-[0.8125rem] lowercase text-fg-subtle transition-colors hover:text-accent"
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
