import Link from "next/link";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { services } from "@/content/home";

/**
 * Services — the commercial offer. Each card states the problem, what the
 * client receives, and the engagement boundary, so scope is visible up front.
 */
export function ServicesSection() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title={services.title}
      intro={services.intro}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {services.items.map((service, index) => (
          <Reveal key={service.title}>
            <article className="flex h-full flex-col border border-border bg-surface p-6">
              <p className="font-mono text-xs text-fg-muted">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight">
                {service.title}
              </h3>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                    Problem
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {service.problem}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                    What you get
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {service.delivered}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                    Scope
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                    {service.scope}
                  </dd>
                </div>
              </dl>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5">
        <div className="border border-border bg-surface-2 p-6 sm:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-fg-muted">
            Secondary service
          </p>
          <h3 className="mt-3 font-display text-xl font-semibold tracking-tight">
            {services.secondary.title}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fg-muted">
            {services.secondary.body}
          </p>
          <p className="mt-4 max-w-3xl border-l-2 border-border pl-4 text-xs leading-relaxed text-fg-muted">
            {services.secondary.scope}
          </p>
          <Link
            href="/#automation"
            className="mt-5 inline-block border border-accent px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-fg"
          >
            See the automation demos
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
