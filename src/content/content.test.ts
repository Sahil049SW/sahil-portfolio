import { describe, expect, it } from "vitest";
import registry from "@content/project_registry.json";
import { projects } from "@/content/projects";
import { contact, hero, process, services } from "@/content/home";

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

  it("requires prototypes to explicitly disclaim client relationships", () => {
    for (const p of projects) {
      if (!p.truthLabel.toLowerCase().startsWith("prototype")) continue;

      const disclaimers = p.caseStudy.notClaimed.join(" ").toLowerCase();

      expect(disclaimers).toMatch(/(?:not (?:a|an) client|no client)/);
    }
  });
});

describe("home positioning content", () => {
  it("keeps the primary CTA pointed at contact and the secondary at work", () => {
    expect(hero.ctas[0].href).toBe("/#contact");
    expect(hero.ctas[1].href).toBe("/#work");
  });

  it("every service states a problem, a deliverable and an engagement scope", () => {
    expect(services.items.length).toBe(4);

    for (const service of services.items) {
      expect(service.title.length).toBeGreaterThan(0);
      expect(service.problem.length).toBeGreaterThan(0);
      expect(service.delivered.length).toBeGreaterThan(0);
      expect(service.scope.length).toBeGreaterThan(0);
    }
  });

  it("states the four-step working process in order", () => {
    expect(process.steps.map((step) => step.title)).toEqual([
      "Understand",
      "Plan",
      "Build",
      "Validate & hand over",
    ]);

    for (const step of process.steps) {
      expect(step.body.length).toBeGreaterThan(0);
    }
  });

  it("lists the enquiry context that makes a first email useful", () => {
    expect(contact.enquiryPrompts.length).toBeGreaterThanOrEqual(3);
    expect(contact.ctaLabel.toLowerCase()).toContain("backend");
  });
});
