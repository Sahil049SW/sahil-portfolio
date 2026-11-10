import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { process } from "@/content/home";

/**
 * How I work — the offered delivery process, not a claim about past results.
 */
export function ProcessSection() {
  return (
    <Section
      id="process"
      eyebrow="How I work"
      title={process.title}
      intro={process.intro}
    >
      <Reveal>
        <ol className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, index) => (
            <li key={step.title} className="bg-surface p-6">
              <span className="font-mono text-xs text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
