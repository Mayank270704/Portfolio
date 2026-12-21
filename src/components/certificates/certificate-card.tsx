import Image from "next/image";
import { Tag } from "@/components/ui/tag";
import type { Certificate } from "@/data/certificates";
import { cn } from "@/lib/utils";

interface CertificateCardProps {
  certificate: Certificate;
  /** Home preview: mark, title, issuer and link only. */
  compact?: boolean;
  /** Heading level for the title. */
  as?: "h2" | "h3";
}

/**
 * Renders a credential with or without an image, an issue date, or an issuer
 * verification link. Nothing is stubbed in when a field is missing: the row
 * simply does not appear.
 */
export function CertificateCard({ certificate, compact = false, as: Heading = "h3" }: CertificateCardProps) {
  const artwork = compact ? null : (certificate.image ?? null);

  return (
    <article className="glow-card group flex h-full flex-col overflow-hidden rounded-[1.25rem]">
      {artwork ? (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-well">
          <Image
            src={artwork.src}
            alt={artwork.alt}
            width={artwork.width}
            height={artwork.height}
            sizes="(max-width: 640px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div className={cn("flex flex-1 flex-col gap-5", compact ? "p-6" : "p-7")}>
        <div className="flex items-start justify-between gap-4">
          <span
            aria-hidden
            className="flex h-11 min-w-11 items-center justify-center rounded-xl border border-line-strong bg-void px-2 font-mono text-[0.6875rem] font-medium tracking-wide text-accent transition-colors duration-300 group-hover:border-accent/60"
          >
            {certificate.mark}
          </span>
          {certificate.issued ? (
            <span className="label tabular">{certificate.issued}</span>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Heading className={cn("leading-snug", compact ? "text-lg" : "text-xl")}>
            {certificate.title}
          </Heading>
          <p className="font-mono text-xs text-fg-subtle">{certificate.issuer}</p>
        </div>

        {!compact && certificate.description ? (
          <p className="text-sm leading-relaxed text-fg-muted">{certificate.description}</p>
        ) : null}

        {!compact && certificate.skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {certificate.skills.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
          {certificate.credentialUrl ? (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.8125rem] text-accent transition-colors hover:text-accent-bright"
            >
              verify ↗<span className="sr-only"> {certificate.title} with the issuer</span>
            </a>
          ) : null}
          {certificate.documentUrl ? (
            <a
              href={certificate.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "font-mono text-[0.8125rem] transition-colors",
                certificate.credentialUrl
                  ? "text-fg-muted hover:text-fg"
                  : "text-accent hover:text-accent-bright",
              )}
            >
              view pdf ↗<span className="sr-only"> {certificate.title} certificate</span>
            </a>
          ) : null}
          {certificate.credentialId ? (
            <span className="label">ID {certificate.credentialId}</span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
