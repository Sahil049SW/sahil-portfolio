import { site } from "@/config/site";
import { contact } from "@/content/home";

/**
 * Contact CTA — mailto only. No backend, no form infrastructure
 * (public content policy #13). The prefill scaffolds the enquiry context
 * listed beside it; it is a prompt, not a required form.
 */
export function ContactCTA() {
  const subject = encodeURIComponent("Backend project enquiry — via portfolio");
  const body = encodeURIComponent(
    [
      "Hi Sahil,",
      "",
      "What I'm building:",
      "",
      "The problem that needs solving:",
      "",
      "Relevant technologies:",
      "",
      "Target timing (if known):",
    ].join("\n"),
  );
  return (
    <div className="border border-border bg-surface bg-grid p-8 sm:p-14">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">
            Start a conversation
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {contact.headline}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-muted">
            {contact.body}
          </p>
          <a
            href={`mailto:${site.email}?subject=${subject}&body=${body}`}
            className="mt-8 inline-block bg-accent px-8 py-3.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
          >
            {contact.ctaLabel}
          </a>
          <p className="mt-4 text-xs text-fg-muted">{site.email}</p>
        </div>
        <div className="border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-fg-muted">
            {contact.enquiryLabel}
          </p>
          <ul className="mt-4 space-y-3">
            {contact.enquiryPrompts.map((prompt) => (
              <li key={prompt} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                <span>{prompt}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-fg-muted">{contact.enquiryNote}</p>
        </div>
      </div>
    </div>
  );
}
