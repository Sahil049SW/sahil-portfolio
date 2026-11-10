import type { Metadata } from "next";
import { canonicalUrl } from "@/config/site";
import { Hero } from "@/components/Hero";
import { ProofStrip } from "@/components/ProofStrip";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ControlPlaneSection } from "@/components/home/ControlPlaneSection";
import { AutomationSection } from "@/components/home/AutomationSection";
import { EnterpriseSection } from "@/components/home/EnterpriseSection";
import { AiWorkflowSection } from "@/components/home/AiWorkflowSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { TechDepthSection } from "@/components/home/TechDepthSection";
import { ContactCTA } from "@/components/ContactCTA";
import { featuredProjects } from "@/content/projects";
import { evidenceLegend } from "@/content/home";

const canonical = canonicalUrl("/");

export const metadata: Metadata = canonical
  ? { alternates: { canonical } }
  : {};

/**
 * Home — founder-led positioning, services, evidence, process and contact:
 * nav → hero → proof strip → services → selected work → flagship →
 * automation demos → enterprise case study → AI-native workflow →
 * how I work → experience/verification → technical depth → contact CTA →
 * footer (chrome lives in layout.tsx).
 */
export default function HomePage() {
  return (
    <>
      {/* 2. Hero */}
      <Hero />

      {/* 3. Proof strip */}
      <ProofStrip />

      {/* 4. Services */}
      <ServicesSection />

      {/* 5. Selected work, labelled by evidence */}
      <Section
        id="work"
        eyebrow="Selected work"
        title="Evidence, labelled by what it actually is"
        intro="A flagship personal system, two interactive prototypes and a documented professional case study. Each is labelled with exactly what it is."
      >
        <Reveal>
          <ul className="grid gap-px border border-border bg-border sm:grid-cols-3">
            {evidenceLegend.map((item) => (
              <li key={item.label} className="bg-surface p-5">
                <h3 className="font-display text-sm font-semibold">{item.label}</h3>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 6. Flagship: AI Agent Control Plane */}
      <ControlPlaneSection />

      {/* 7. Business automation demos */}
      <AutomationSection />

      {/* 8. Enterprise engineering case study */}
      <EnterpriseSection />

      {/* 9. AI-native engineering workflow */}
      <AiWorkflowSection />

      {/* 10. Working approach */}
      <ProcessSection />

      {/* 11. Professional experience / founder introduction */}
      <ExperienceSection />

      {/* 12. Technical depth */}
      <TechDepthSection />

      {/* 13. Contact CTA */}
      <Section id="contact">
        <Reveal>
          <ContactCTA />
        </Reveal>
      </Section>
    </>
  );
}
