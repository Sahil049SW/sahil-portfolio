import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ReviewWorkflowDemo } from "@/components/ReviewWorkflowDemo";
import { reviewWorkflowCopy } from "@/content/home";

export function AutomationSection() {
  return (
    <Section
      id="automation"
      eyebrow="Business automation"
      title="Workflows that replace repetitive effort"
      intro="A prototype demo running on deterministic synthetic data — built to be inspected, not just described."
    >
      <Reveal>
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <h3 className="font-display text-xl font-semibold">{reviewWorkflowCopy.title}</h3>
            <span className="border border-border px-2 py-0.5 text-[11px] uppercase tracking-wide text-fg-muted">
              {reviewWorkflowCopy.type}
            </span>
          </div>
          <ReviewWorkflowDemo />
        </div>
      </Reveal>
    </Section>
  );
}
