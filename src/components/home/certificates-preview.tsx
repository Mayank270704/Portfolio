import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { CertificateCard } from "@/components/certificates/certificate-card";
import { certificates } from "@/data/certificates";

/** The homepage shows at most this many credentials. */
export const CERTIFICATE_PREVIEW_LIMIT = 4;

/**
 * A row of credential cards: a swipeable strip on phones, a four-up grid on
 * desktop.
 */
export function CertificatesPreview() {
  const preview = certificates.slice(0, CERTIFICATE_PREVIEW_LIMIT);
  if (preview.length === 0) return null;

  return (
    <Section labelledBy="certificates-heading" bleed>
      <Reveal className="flex flex-col gap-12">
        <div data-reveal className="shell">
          <SectionHeading
            id="certificates-heading"
            eyebrow="Certifications"
            title="Certified, and checkable"
            lede="Each credential links to the certificate itself."
            action={
              <Button href="/certificates" variant="outline" size="sm">
                All certificates
              </Button>
            }
          />
        </div>

        <div data-reveal className="shell max-lg:px-0">
          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {preview.map((certificate) => (
              <li
                key={certificate.id}
                className="w-[78vw] max-w-80 shrink-0 snap-start lg:w-auto lg:max-w-none"
              >
                <CertificateCard certificate={certificate} compact />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
