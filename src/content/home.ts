// Home page copy. Source: approved public content (approved content), verbatim where defined.
// Professional facts: approved professional facts. Claims: verified claim set.

export const hero = {
  eyebrow: "Independent software engineering practice · Founded by Sahil Swain",
  headline: "Java & Spring Boot backend engineering for agencies and product teams.",
  supporting:
    "I'm Sahil. I help software teams build APIs, ship backend features, integrate systems, and resolve stubborn engineering problems — with testing, documentation, and a handover the team can maintain.",
  ctas: [
    { label: "Discuss a backend project", href: "/#contact" },
    { label: "Explore selected work", href: "/#work" },
  ],
  proofLine: "4+ years of Java and backend engineering · Lead Engineer experience · Enterprise systems",
} as const;

// Services — scoped backend offer for agencies and existing product teams.
// Descriptions state the problem, the deliverable, and the agreed scope.
// No volume, turnaround, or outcome claims.
export const services = {
  title: "Backend engineering support for teams shipping software.",
  intro:
    "I work with agencies and product teams that already have a product in motion. Whether you need a backend feature delivered, an integration completed or an engineering problem investigated, we'll agree on the scope and definition of done before implementation starts.",
  items: [
    {
      title: "Backend feature & API development",
      problem:
        "A product decision is made, the client or frontend team is waiting, and the backend work is queued behind everything else.",
      delivered:
        "REST endpoints, service logic, validation, persistence, and the tests around them — implemented inside your existing Spring Boot codebase and conventions.",
      scope:
        "One feature set or endpoint group at a time, against agreed interfaces and acceptance criteria, with each increment reviewable on its own.",
    },
    {
      title: "Third-party & system integrations",
      problem:
        "A payment provider, logistics API, data source, or internal service has to connect, and the failure modes are unclear.",
      delivered:
        "Integration code, request and response mapping, error and retry handling, and configuration that keeps environments separate.",
      scope:
        "Access to the third party's documentation or sandbox, and an environment where the integration can be tested end to end.",
    },
    {
      title: "Debugging, SQL & backend improvements",
      problem:
        "A defect, slow query, or fragile flow is costing the team time, and nobody has the bandwidth to trace it properly.",
      delivered:
        "Root-cause analysis, a minimal fix, and a written explanation of what was wrong, what changed, and what to watch for.",
      scope:
        "Defects reproducible in an environment I can access. Larger refactors are proposed as separate work rather than folded into a bug fix.",
    },
    {
      title: "Testing, documentation & handover",
      problem:
        "The code works today, but only its original author understands it, and the team is wary of changing it.",
      delivered:
        "Unit and integration tests around the delivered work, a concise architecture or change note, and a walkthrough for the team taking it on.",
      scope:
        "Covers the code delivered in the engagement. A full audit of an existing legacy system would be scoped and agreed as its own piece of work.",
    },
  ],
  secondary: {
    title: "Spreadsheet & data workflow automation",
    body:
      "A secondary service for small, repetitive data processes: messy spreadsheet input, deterministic validation and normalisation, duplicate and anomaly reporting, and a clean output someone can trust.",
    scope:
      "Deterministic rules over heuristics, so every change is explainable. The demos on this site run on synthetic data.",
  },
} as const;

// Working approach — describes the process offered to clients, not past results.
export const process = {
  title: "A small, transparent way of working.",
  intro:
    "Before work starts, we agree on what needs to change and how we'll verify it. You'll see progress in reviewable steps, followed by testing and a documented handover.",
  steps: [
    {
      title: "Understand",
      body:
        "We clarify the problem, the scope, and what the finished work needs to make possible. I ask for the context that changes the shape of the solution — existing architecture, constraints, and what has already been tried.",
    },
    {
      title: "Plan",
      body:
        "We agree on the approach, interfaces, and constraints, and write down what is in scope before implementation starts. You know what you are getting, and what sits outside the boundary.",
    },
    {
      title: "Build",
      body:
        "Implementation happens in small, reviewable increments, so you can follow progress and correct direction early instead of discovering a mismatch at the end.",
    },
    {
      title: "Validate & hand over",
      body:
        "The work is tested and documented, and I walk the team through what changed, why it changed, and how to look after it once the engagement ends.",
    },
  ],
} as const;

// Evidence key — keeps the three claim categories visually distinct before a
// visitor opens any case study.
export const evidenceLegend = [
  {
    label: "Professional experience",
    body: "Enterprise backend work, described at the engineering level that employment records support.",
  },
  {
    label: "Personal project",
    body: "Independent engineering work, documented with its architecture, decisions and current status.",
  },
  {
    label: "Prototype / synthetic data",
    body: "Interactive demos built on deterministic synthetic fixtures, runnable directly on this site.",
  },
] as const;

export const flagship = {
  title: "AI Agent Control Plane",
  type: "Personal engineering project",
  principle: "The model is not the framework. The framework controls the model.",
  cta: { label: "Explore architecture", href: "/work/ai-agent-control-plane" },
} as const;

// AI-native workflow — approved public content "AI-native workflow".
// Only completed and verified work is listed here (verified claim set).
// Final visual polish and production deployment are intentionally not claimed.
export const aiWorkflow = {
  title: "AI-native engineering workflow",
  body: "AI models are used as engineering collaborators for tasks such as design exploration, implementation, code review, testing assistance, refactoring, and documentation.",
  uses: [
    "Planning / design exploration",
    "Implementation",
    "Code review",
    "Testing assistance",
    "Refactoring",
    "Documentation",
  ],
  // Verified completed work only. Documented model roles: GLM-5.3 handled
  // planning and the read-only senior audit; DeepSeek V4.1 Flash was the
  // implementation model. Both acted as collaborators under human review.
  pipeline: [
    "Specification",
    "Implementation — DeepSeek V4.1 Flash",
    "Read-only senior audit — GLM-5.3",
    "Targeted remediation (human-led)",
    "Validation",
  ],
} as const;

// Technical depth — grouped capabilities from the résumé skills section.
// Source: approved professional facts "Technical capabilities listed on résumé".
// Grouped by domain, not a flat technology list. Capabilities here are the
// general professional profile and are not attributed to any single project.
// The "Python & Web" group is not résumé-listed — it is broader technical
// background / user-confirmed capability (verified claim set).
export const technicalDepth = [
  {
    group: "Languages & Frameworks",
    items: ["Java 8 / 11 / 17", "Spring Boot", "Spring Security", "Spring Data JPA", "REST APIs"],
  },
  {
    group: "Data & Messaging",
    items: ["Apache Kafka", "MySQL", "Snowflake", "Flyway"],
  },
  {
    group: "Cloud & Infrastructure",
    items: ["AWS S3 / EC2 / Lambda / CodePipeline / ECS", "Docker", "Kubernetes", "Helm"],
  },
  {
    group: "Delivery & Quality",
    items: ["JUnit 5 / Mockito / Integration Testing", "Jenkins / GitHub Actions / AWS CodePipeline", "Git / Bitbucket / Jira / Agile / Scrum / Code Review"],
  },
  {
    group: "Python & Web",
    items: ["Python", "Django"],
  },
] as const;

export const about = {
  title: "About Sahil",
  paragraphs: [
    "I'm Sahil Swain, a software engineer focused on backend systems, automation, AI-assisted workflows, and practical tooling.",
    "My background is in enterprise software engineering with Java, Spring Boot, Microservices, AWS and Kafka. That work taught me that reliability is mostly a set of small decisions: explicit states, sensible failure handling, tests that mean something, and documentation someone can actually use.",
    "I'm extending that foundation into AI systems that are structured, testable, and designed around explicit workflows rather than hype. I prefer showing the work — demos, tests, written decisions — over describing it in adjectives.",
  ],
} as const;

export const contact = {
  headline: "Tell me what you're building — and where it is stuck.",
  body: "I work with agencies, product studios, and in-house teams that need backend work delivered with clear scope and no surprises. A short email with the context below is enough to start a conversation.",
  enquiryLabel: "A useful first email can include",
  enquiryPrompts: [
    "What you're building, and who it is for.",
    "The problem that needs solving, or the feature that needs shipping.",
    "Relevant technologies and existing architecture constraints.",
    "Target timing (if known), and what a good outcome looks like.",
  ],
  enquiryNote: "Optional guidance — share as much or as little as is useful.",
  ctaLabel: "Discuss a backend project",
} as const;

export const reviewWorkflowCopy = {
  title: "Customer Follow-Up & Review Workflow",
  type: "Prototype / Business Automation Demo",
} as const;

export const enterpriseCopy = {
  title: "Issuer Shared Service — CitiBank Data Lake",
  type: "Professional experience case study",
  disclosure:
    "Publicly described only at the engineering level supported by the résumé. No confidential implementation details, internal hostnames, credentials, customer-sensitive data, or proprietary business rules.",
  cta: { label: "Read the case study", href: "/work/enterprise-backend-engineering" },
} as const;
