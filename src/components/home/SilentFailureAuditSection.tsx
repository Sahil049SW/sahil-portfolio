import { ExternalLink } from "@/components/ExternalLink";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { site } from "@/config/site";
import { silentFailureAudit } from "@/content/home";

/**
 * Fixed-scope Silent Failure Audit offer, placed directly below the selected
 * work case studies. Links only to the public pytest-pagewatch package and
 * repository, the Wise payment link, and the existing email contact;
 * LedgerGuard is referenced as the 4-customer simulation in scripts/demo.py.
 */
export function SilentFailureAuditSection() {
  const subject = encodeURIComponent("Silent Failure Audit — $149 flat");

  return (
    <Section
      id="silent-failure-audit"
      eyebrow={silentFailureAudit.eyebrow}
      title={silentFailureAudit.title}
      intro={silentFailureAudit.intro}
    >
      <Reveal>
        <div className="mb-5 border border-border bg-surface p-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
            {silentFailureAudit.sampleReportLabel}
          </p>
          <p className="mt-4 font-mono text-sm leading-relaxed text-fg">
            {silentFailureAudit.sampleReportHeader}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-fg-muted">
            {silentFailureAudit.sampleReportNote}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Reveal>
          <div className="border border-border bg-surface p-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              {silentFailureAudit.auditLabel}
            </p>
            <ul className="mt-5 space-y-5">
              {silentFailureAudit.audits.map((item) => (
                <li key={item.title} className="border-t border-border pt-5 first:border-t-0 first:pt-0">
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {item.body}
                    {"links" in item && item.links && (
                      <>
                        {" ("}
                        {item.links.map((link, index) => (
                          <span key={link.label}>
                            {index > 0 && " / "}
                            <ExternalLink
                              target={link.target}
                              className="text-accent underline underline-offset-4"
                            >
                              {link.label}
                            </ExternalLink>
                          </span>
                        ))}
                        {")."}
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-5">
          <Reveal>
            <div className="h-full border border-border bg-surface p-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                {silentFailureAudit.deliverablesLabel}
              </p>
              <ul className="mt-5 space-y-3">
                {silentFailureAudit.deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-border pt-5 text-sm leading-relaxed text-fg-muted">
                {silentFailureAudit.cleanRun}
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="border border-border bg-surface-2 p-6">
              <p className="text-sm leading-relaxed text-fg">{silentFailureAudit.terms}</p>
              <a
                href={silentFailureAudit.ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block bg-accent px-8 py-3.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
              >
                {silentFailureAudit.ctaLabel}
              </a>
              <p className="mt-3 text-sm leading-relaxed text-fg">
                {silentFailureAudit.kickoff}
              </p>
              <div className="mt-5 border-t border-border pt-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  {silentFailureAudit.securityLabel}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                  {silentFailureAudit.securityTerms}
                </p>
              </div>
              <a
                href={`mailto:${site.email}?subject=${subject}`}
                className="mt-3 block w-fit text-xs text-fg-muted underline underline-offset-4 transition-colors hover:text-fg"
              >
                Email me
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
