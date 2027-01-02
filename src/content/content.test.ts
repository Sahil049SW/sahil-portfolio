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

  it("describes the $249 Billing Bug Hunt and Fix offer", () => {
    const copy = JSON.stringify(silentFailureAudit);
    expect(silentFailureAudit.eyebrow).toBe("Fixed Scope · PR With Tests in 5 Days");
    expect(silentFailureAudit.title).toBe("Billing Bug Hunt and Fix — $249 Flat");
    expect(silentFailureAudit.intro).toBe(
      "For SaaS teams running Stripe or Paddle in production. I read your billing and webhook code by hand, find the silent failures that cost you money, and fix them.",
    );
    expect(copy).toContain("$249");
    expect(silentFailureAudit.terms).toContain("paid after you merge");
    expect(silentFailureAudit.fallback).toBe(
      "Can't share code? The $149 read-only audit is still available: a written report within 48 hours, paid after you read it.",
    );
    expect(copy).not.toContain("After paying");
    expect(copy).not.toContain("wise.com");
  });

  it("states security and data-handling terms near checkout", () => {
    const security = silentFailureAudit.securityTerms.toLowerCase();
    expect(security).toContain("read access to your repo");
    expect(security).toContain("never touch production");
    expect(security).toContain("never need a write key");
    expect(security).toContain("no customer pii");
    expect(security).toContain("delete my local copy of your repo");
  });

  it("uses an email CTA and avoids em-dashes in edited audit copy", () => {
    expect(silentFailureAudit.ctaLabel).toBe("Email your repo link →");
    expect(silentFailureAudit).not.toHaveProperty("ctaUrl");
    expect(silentFailureAudit.kickoff).toContain("swainsahil079@gmail.com");
    expect(silentFailureAudit.kickoff).not.toContain("After paying");

    const editedCopy = [
      silentFailureAudit.eyebrow,
      silentFailureAudit.intro,
      silentFailureAudit.terms,
      silentFailureAudit.ctaLabel,
      silentFailureAudit.kickoff,
      silentFailureAudit.fallback,
      silentFailureAudit.securityLabel,
      silentFailureAudit.securityTerms,
      ...silentFailureAudit.deliverables,
    ].join("\n");
    expect(editedCopy).not.toContain("—");
  });

  it("requires prototypes to explicitly disclaim client relationships", () => {
    for (const p of projects) {
      if (!p.truthLabel.toLowerCase().startsWith("prototype")) continue;

      const disclaimers = p.caseStudy.notClaimed.join(" ").toLowerCase();

      expect(disclaimers).toMatch(/(?:not (?:a|an) client|no client)/);
    }
  });
});
