import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { resume } from "@/data/resume";
import { joinMeta } from "@/lib/format";

/**
 * Download and preview for the resume PDF, as a dark sheet.
 *
 * When the file is not available no anchor is rendered at all, so there is
 * never a link pointing at a missing document.
 */
export function ResumePanel() {
  const { available, url, fileName, updated, sizeLabel } = resume.file;

  if (!available || !url) {
    return (
      <EmptyState
        eyebrow="resume"
        title="The downloadable resume is being finalised"
        body="Everything in the PDF is already on this page: education, experience, focus areas and the technical ground. The file will be linked here once it is ready."
      />
    );
  }

  const meta = joinMeta(["pdf", updated ? `updated ${updated}` : null, sizeLabel]);

  return (
    <div className="edge-highlight relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="flex flex-col gap-6 p-7 sm:p-8">
        <div className="flex flex-col gap-3">
          <span className="eyebrow">download</span>
          <h2 className="text-3xl tracking-[-0.03em]">Full resume</h2>
          {meta ? <p className="label">{meta}</p> : null}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={url} external size="lg" download={fileName}>
            Download PDF
            <span aria-hidden>↓</span>
          </Button>
          <Button href={url} external variant="outline" size="lg">
            Open in new tab ↗
          </Button>
        </div>
      </div>

      <div className="border-t border-line bg-void p-3">
        <iframe
          src={url}
          title="Resume preview"
          className="h-[38rem] w-full rounded-2xl border-0 bg-well"
          loading="lazy"
        />
      </div>
    </div>
  );
}
