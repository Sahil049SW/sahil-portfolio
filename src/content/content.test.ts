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

  it("positions the audit for production Stripe backends, not only fast-shipped Python apps", () => {
    const intro = silentFailureAudit.intro.toLowerCase();
    expect(intro).toContain("saas ctos");
    expect(intro).toContain("cfos");
    expect(intro).toContain("engineering teams");
    expect(intro).toContain("stripe-backed backends");
    expect(intro).toContain("python/fastapi");
    expect(intro).toContain("java/spring");
    expect(intro).toContain("node");
    expect(intro).toContain("ai-assisted");
    expect(silentFailureAudit.intro).not.toContain(
      "For founders and small teams running Python, FastAPI, or Stripe backends shipped fast with Cursor, Claude, or Lovable",
    );
  });

  it("shows a labeled example report header without presenting it as a real catch", () => {
    expect(silentFailureAudit.sampleReportLabel.toLowerCase()).toContain("example report header");
    expect(silentFailureAudit.sampleReportHeader).toContain(
      "Example report header: 14 of 1,200 accounts checked | $4,200/mo unbilled since March price change | 2 overcharged accounts flagged first for immediate outreach",
    );
    expect(silentFailureAudit.sampleReportHeader).toContain("$4,200/mo unbilled since March price change");
    expect(silentFailureAudit.sampleReportHeader).toContain(
      "2 overcharged accounts flagged first for immediate outreach",
    );
    expect(silentFailureAudit.sampleReportNote.toLowerCase()).toContain("example");
    expect(silentFailureAudit.sampleReportNote.toLowerCase()).toContain("not a real customer catch");
  });

  it("explains the verified clean-run report when zero mismatches are found", () => {
    const cleanRunCopy = `${silentFailureAudit.cleanRun} ${silentFailureAudit.deliverables.join(" ")}`.toLowerCase();
    expect(cleanRunCopy).toContain("zero mismatches");
    expect(cleanRunCopy).toContain("verified clean-run report");
    expect(cleanRunCopy).toContain("0 of y accounts checked had billing drift");
    expect(cleanRunCopy).toContain("webhook signature");
    expect(cleanRunCopy).toContain("idempotency");
    expect(cleanRunCopy).toContain("pagination");
  });

  it("states security and data-handling terms near checkout", () => {
    const security = silentFailureAudit.securityTerms.toLowerCase();
    expect(security).toContain("read-only restricted stripe api key only");
    expect(security).toContain("zero production writes");
    expect(security).toContain("customer ids only");
    expect(security).toContain("no customer pii");
    expect(security).toContain("local repo copy");
    expect(security).toContain("delete");
    expect(security).toContain("key revocation reminder");
    expect(security).toContain("48h delivery");
  });

  it("keeps checkout links intact and avoids em-dashes in edited audit copy", () => {
    expect(silentFailureAudit.ctaUrl).toBe("https://wise.com/pay/r/13sEZQwK3deKoxU");
    expect(silentFailureAudit.kickoff).toContain("swainsahil079@gmail.com");

    const editedCopy = [
      silentFailureAudit.intro,
      silentFailureAudit.sampleReportLabel,
      silentFailureAudit.sampleReportHeader,
      silentFailureAudit.sampleReportNote,
      silentFailureAudit.cleanRun,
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
