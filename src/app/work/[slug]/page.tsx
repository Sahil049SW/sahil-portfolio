import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { ControlPlaneVisual } from "@/components/ControlPlaneVisual";
import { DemoVideo } from "@/components/DemoVideo";
import { ReviewWorkflowDemo } from "@/components/ReviewWorkflowDemo";
import { SpreadsheetDemo } from "@/components/SpreadsheetDemo";
import { projects, getProject } from "@/content/projects";
import { canonicalUrl } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const canonical = canonicalUrl(`/work/${project.slug}`);

  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
    ...(canonical ? { alternates: { canonical } } : {}),
  };
}

function projectDemo(slug: string): React.ReactNode {
  switch (slug) {
    case "ai-agent-control-plane":
      return <ControlPlaneVisual />;
    case "customer-follow-up-workflow":
      return <ReviewWorkflowDemo />;
    case "spreadsheet-workflow-automation":
      return <SpreadsheetDemo />;
    case "ledgerguard":
      return (
        <DemoVideo
          title="LedgerGuard demo recording"
          src="/demos/ledgerguard-demo-v1.mp4"
          caption="45-second silent terminal recording: the 164-test suite passing, then scripts/demo.py running three failure scenarios against a naive webhook handler on simulated Stripe, the MRR drift report, and a revocation approval aborted as stale because Stripe changed first."
        />
      );
    case "airlock":
      return (
        <DemoVideo
          title="Airlock demo recording"
          src="/demos/airlock-demo-v1.mp4"
          caption="90-second silent terminal recording: the 243-test suite passing, then scripts/demo.py running scripted agent scenarios against a naive loop with fake providers, ending in the side-by-side scoreboard."
        />
      );
    default:
      return null;
  }
}

/** Slugs whose demo is a recording rather than an interactive component. */
const recordedDemoSlugs = new Set(["ledgerguard", "airlock"]);

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <CaseStudyLayout
      project={project}
      demo={projectDemo(project.slug)}
      demoTitle={recordedDemoSlugs.has(project.slug) ? "Demo recording" : undefined}
    />
  );
}
