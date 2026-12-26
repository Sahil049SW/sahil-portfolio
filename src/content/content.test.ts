import { describe, expect, it } from "vitest";
import registry from "@content/project_registry.json";
import { silentFailureAudit } from "@/content/home";
import { projects } from "@/content/projects";

describe("content registry integrity", () => {
  it("every registry slug has typed project content", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const entry of registry.projects) {
      expect(slugs.has(entry.slug)).toBe(true);
    }
  });

  it("slugs are unique and route-safe", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("every project carries a truth label and a complete case study", () => {
    for (const p of projects) {
      expect(p.truthLabel.length).toBeGreaterThan(0);
      expect(p.caseStudy.problem.length).toBeGreaterThan(0);
      expect(p.caseStudy.notClaimed.length).toBeGreaterThan(0);
    }
  });

  it("links ai-webhook-triage to its public repository and demo video", () => {
    const project = projects.find((p) => p.slug === "ai-webhook-triage");
    expect(project?.featured).toBe(true);
    const hrefs = project?.caseStudy.links.map((l) => (l.target.kind === "external" ? l.target.href : null));
    expect(hrefs).toEqual([
      "https://github.com/Sahil049SW/ai-webhook-triage",
      "https://youtu.be/9Ybl2W1Zg9w",
    ]);
  });

  it("links ledgerguard and airlock to their public repositories", () => {
    const ledgerguard = projects.find((p) => p.slug === "ledgerguard");
    const airlock = projects.find((p) => p.slug === "airlock");
    const ledgerguardHrefs = ledgerguard?.caseStudy.links.map((l) =>
      l.target.kind === "external" ? l.target.href : null,
    );
    const airlockHrefs = airlock?.caseStudy.links.map((l) =>
      l.target.kind === "external" ? l.target.href : null,
    );
    expect(ledgerguardHrefs).toEqual(["https://github.com/Sahil049SW/ledgerguard"]);
    expect(airlockHrefs).toEqual(["https://github.com/Sahil049SW/airlock"]);
  });

  it("frames the $367.00/mo audit figure as a 4-customer simulation", () => {
    const stripeAudit = silentFailureAudit.audits.find((item) => item.title === "Stripe & Webhook Drift");
    expect(stripeAudit?.body).toContain("$367.00/mo");
    expect(stripeAudit?.body).toContain("4-customer simulation");
    expect(stripeAudit?.body).toContain("scripts/demo.py");
    expect(stripeAudit?.body.toLowerCase()).toContain("not a real customer catch");
    expect(stripeAudit?.body.toLowerCase()).not.toContain("caught $367");
  });

  it("requires prototypes to explicitly disclaim client relationships", () => {
    for (const p of projects) {
      if (!p.truthLabel.toLowerCase().startsWith("prototype")) continue;

      const disclaimers = p.caseStudy.notClaimed.join(" ").toLowerCase();

      expect(disclaimers).toMatch(/(?:not (?:a|an) client|no client)/);
    }
  });
});
