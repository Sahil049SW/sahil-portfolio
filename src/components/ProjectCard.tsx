import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import type { Project } from "@/lib/types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  // Only real (HTTPS-validated) links are shown on the card; placeholders stay on the case study page.
  const externalLinks = project.caseStudy.links.filter((link) => link.target.kind === "external");

  return (
    <div className="group flex h-full flex-col border border-border bg-surface p-6 transition-colors hover:border-accent">
      <Link href={`/work/${project.slug}`} className="flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-display text-xs text-fg-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="border border-border px-2 py-0.5 text-[11px] uppercase tracking-wide text-fg-muted">
            {project.truthLabel}
          </span>
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-wide text-fg-muted">{project.type}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">{project.summary}</p>
        <span className="mt-5 text-sm font-medium text-accent">
          View case study <span aria-hidden="true">→</span>
        </span>
      </Link>
      {externalLinks.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-4 text-sm">
          {externalLinks.map((link) => (
            <li key={link.label}>
              <ExternalLink target={link.target} className="text-fg underline underline-offset-4 hover:text-accent">
                {link.label} <span aria-hidden="true">↗</span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
