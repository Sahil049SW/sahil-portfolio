// Typed project content module.
// Registry source: content/project_registry.json
// Copy sources: approved public content, verified claim set, approved professional facts
// Rule: every factual claim here traces to an approved doc. Nothing invented.

import registry from "@content/project_registry.json";
import { externalLink, placeholderLink } from "@/lib/link-state";
import type { Project } from "@/lib/types";

type RegistryEntry = (typeof registry.projects)[number];

const registryBySlug = new Map<string, RegistryEntry>(
  registry.projects.map((p) => [p.slug, p]),
);

function fromRegistry(slug: string): RegistryEntry {
  const entry = registryBySlug.get(slug);
  if (!entry) {
    throw new Error(`Project slug "${slug}" missing from content/project_registry.json`);
  }
  return entry;
}

export const projects: Project[] = [
  {
    ...fromRegistry("ai-webhook-triage"),
    summary:
      "An open-source FastAPI service that accepts webhooks in milliseconds, deduplicates retried deliveries, verifies GitHub signatures, triages each event with an LLM (with a rule-based fallback), and recovers in-flight work after a crash.",
    techStack: [
      "Python 3.12",
      "FastAPI",
      "Pydantic",
      "SQLite",
      "httpx",
      "Docker",
      "GitHub Actions",
      "Gemini (OpenAI-compatible API)",
    ],
    showcase: [
      "202 Accepted in milliseconds; triage runs in a background worker",
      "Idempotent intake: a retried delivery is stored once and triaged once",
      "GitHub HMAC-SHA256 signature verification; forged requests get 401",
      "LLM triage with a deterministic rule-based fallback",
      "SIGKILL mid-triage: the event is requeued and finished on restart",
      "Audit trail of every event and its attempts",
      "64 automated tests and CI on every push",
    ],
    caseStudy: {
      problem:
        "Webhook providers retry, servers restart halfway through a job, and LLM APIs time out. A naive handler processes retried events twice, loses work on a crash, or makes the sender wait on a slow model.",
      context: [
        "Personal open-source engineering project (MIT license), built in December 2026.",
        "A recorded 2-minute demo triggers each failure mode on purpose: duplicate delivery, forged signature, and a hard kill mid-triage.",
        "Checked against real GitHub deliveries through a tunnel: a redelivery reused the original delivery ID and was stored once.",
      ],
      built: [
        "POST /webhook for a shared-secret JSON envelope, and POST /webhook/github for GitHub's native format with X-Hub-Signature-256 verification over the raw request body.",
        "SQLite as a durable queue: a unique idempotency key, a received → processing → processed | failed status flow, and up to 3 attempts per event.",
        "A background worker that asks any OpenAI-compatible chat API (Gemini in the demo) for category, priority, summary and next action, and falls back to keyword rules on timeout, error or unusable output.",
        "Startup recovery that requeues events left in processing after a crash, plus graceful shutdown that lets an in-flight call finish.",
        "A Docker image (non-root, with a health check) and GitHub Actions CI that runs the tests, builds the image and smoke-tests /health.",
      ],
      architecture: {
        description: [
          "Intake answers 202 immediately and the worker does the slow part, so a slow LLM never makes the sender time out. Each result records which path produced it: llm, fallback or mock.",
          "Duplicates are rejected by the database itself, so a retried delivery never causes a second LLM call or a second alert.",
        ],
        diagram: "webhook-triage",
      },
      decisions: [
        "Treat the LLM as an unreliable dependency: a timeout plus a deterministic fallback, so an outage lowers triage quality instead of taking the service down.",
        "Use the provider's delivery ID as the idempotency key, and check that assumption against the real provider rather than the docs alone.",
        "SQLite instead of Redis or Kafka for a single instance: durable with no extra infrastructure. Where that stops working is documented in the README.",
      ],
      validation: [
        "64 automated tests (pytest), run in GitHub Actions CI on every push.",
        "Manual checks recorded in the README: SIGKILL mid-triage (the event was requeued and finished with attempts: 2), and real GitHub ping, push, redelivery and forged-signature requests.",
      ],
      notClaimed: [
        "Not a client deployment. No client relationship, users or business outcomes are claimed.",
        "Alerts are at-least-once, not exactly-once.",
        "Single-instance design; not load-tested at scale.",
      ],
      links: [
        {
          label: "GitHub repository",
          target: externalLink("https://github.com/Sahil049SW/ai-webhook-triage"),
          kind: "repo",
        },
        {
          label: "2-minute demo (YouTube)",
          target: externalLink("https://youtu.be/9Ybl2W1Zg9w"),
          kind: "demo",
        },
      ],
    },
  },
  {
    ...fromRegistry("ai-agent-control-plane"),
    summary:
      "A visual control surface for an agent framework that separates model reasoning from framework control: plan, verify, request human decisions where required, execute, and audit.",
    showcase: [
      "Execution state",
      "Proposed operation",
      "Verification state",
      "Human decision checkpoint",
      "Audit trail",
      "Operation history",
      "Risk / status information",
    ],
    caseStudy: {
      problem:
        "AI agents that call tools and take actions are hard to trust when the model's reasoning and the system's control logic are tangled together. There is no clear place to see what the agent intends to do, whether it was verified, or why it was allowed to run.",
      context: [
        "Personal engineering project informed by my broader AI Agent Framework work.",
        "The AI Agent Framework itself is not published in this portfolio, so it is not publicly inspectable here.",
        "Designed as a control surface for agentic systems rather than another chat interface.",
      ],
      built: [
        "A control-plane interface, demonstrated through the scripted prototype on this page, that surfaces agent/task state, planning, verification, human decision checkpoints, execution, and audit history as first-class objects.",
        "In the prototype, a strict separation is demonstrated between model reasoning and framework control: the framework — not the model — decides what the model is allowed to do.",
      ],
      architecture: {
        description: [
          "The core principle: the model is not the framework. The framework controls the model.",
          "Proposed operations flow through explicit states — planned, verified, approved or rejected at human checkpoints where required, executed, and recorded in an audit trail.",
        ],
        diagram: "control-plane",
      },
      decisions: [
        "Model output is treated as a proposal in the prototype workflow, never as an instruction.",
        "Human decision points are explicit states in the workflow, not implicit prompts.",
        "In the prototype, every operation is recorded so the demonstrated behavior is auditable after the fact.",
      ],
      validation: [
        "The prototype's scripted state cycle (operation proposed → verified → human checkpoint → executed → audited, or rejected at the checkpoint) is covered by deterministic unit tests in src/lib/control-plane.test.ts.",
      ],
      notClaimed: [
        "Not a deployed commercial product.",
        "No client usage, users, or business outcomes are claimed.",
      ],
      links: [
        // deployment metadata configuration — the interactive demo runs on this page; no external
        // demo URL is required. The source repository stays unavailable until
        // a verified public repository exists.
        {
          label: "Source repository",
          target: placeholderLink("No verified public repository exists yet"),
          kind: "repo",
          note: "Not yet publicly available — no verified public repository exists.",
        },
      ],
    },
  },
  {
    ...fromRegistry("customer-follow-up-workflow"),
    summary:
      "A small workflow that helps a business follow up with customers after a completed service and makes it easier for customers to leave genuine feedback.",
    showcase: [
      "Service completed → customer recorded → follow-up scheduled → neutral review request → event tracked",
      "Every customer receives the same neutral request",
      "No sentiment-based review gating, ever",
    ],
    caseStudy: {
      problem:
        "Small service businesses finish a job and then lose the thread: no structured follow-up, no consistent review request, no record of what was sent to whom.",
      context: [
        "Prototype / business automation demo. Synthetic customer data only.",
        "Not a client deployment and not affiliated with any specific business.",
      ],
      built: [
        "A deterministic workflow: service completed → customer recorded → follow-up scheduled → neutral review request → event tracked.",
        "An event log that makes every step inspectable.",
      ],
      architecture: {
        description: [
          "A linear, inspectable state flow. Each customer moves through the same steps, and every transition is recorded as an event.",
        ],
        diagram: "review-workflow",
      },
      decisions: [
        "Every customer receives the same neutral review request.",
        "Review requests are never gated or suppressed based on predicted sentiment.",
        "Demo runs on deterministic synthetic fixtures — no backend, no real customer data.",
      ],
      validation: [
        "Workflow transitions are covered by unit tests, including an explicit assertion that no sentiment-based gating exists.",
      ],
      notClaimed: [
        "Not a client project. No business is a client of this demo.",
        "No revenue, conversion, or review-volume outcomes are claimed.",
      ],
      links: [{ label: "Source repository", target: placeholderLink("Repository URL not supplied"), kind: "repo" }],
    },
  },
  {
    ...fromRegistry("enterprise-backend-engineering"),
    summary:
      "A multi-microservice financial file-ingestion platform — the Issuer Shared Service / CitiBank Data Lake — involving Java 17, Spring Boot, AWS S3, Apache Kafka, MySQL, Flyway, Docker and Helm.",
    techStack: [
      "Java 17",
      "Spring Boot",
      "Microservices",
      "AWS S3",
      "Apache Kafka",
      "MySQL",
      "Flyway",
      "Docker",
      "Helm",
      "Autosys",
    ],
    showcase: [
      "Secure file-ingestion workflow",
      "S3 access verification",
      "Metadata / pipeline tracking",
      "Service orchestration",
      "Retry and exception handling",
      "Flyway migrations",
      "JaCoCo test coverage raised from ~40% to 80%+",
      "Deployment collaboration with Helm / ECS / Autosys",
    ],
    caseStudy: {
      problem:
        "Financial file ingestion needs to be secure, trackable, and recoverable: files must be verified, tracked through a pipeline, and retried cleanly when things fail.",
      context: [
        "Professional experience case study from work at HCL Technologies (Lead Engineer, May 2025 – Sep 2025), described only at a non-confidential level supported by the résumé.",
        "Stack: Java 17, Spring Boot, Microservices, AWS S3, Apache Kafka, MySQL, Flyway, Docker, Helm, Autosys.",
        "The architecture shown here is a generalized public pattern, not an exact client topology.",
      ],
      built: [
        "Secure file-ingestion workflow with S3 access verification before processing.",
        "File metadata and pipeline tracking so every ingested file has an inspectable lifecycle.",
        "Orchestrator and client services (BanzaiUploadService, BanzaiTriggerService) with exception handling and retry logic.",
        "Flyway-managed schema migrations and automated scheduling.",
      ],
      architecture: {
        description: [
          "Résumé-supported responsibilities include S3 access verification, metadata and pipeline tracking, service orchestration, retry handling, migrations, scheduling, and deployment collaboration.",
          "Kafka, MySQL, Docker, Helm, ECS, and Autosys are shown as approved technology context only; the diagram does not claim how they were connected inside the client system.",
        ],
        diagram: "iss-data-lake",
      },
      decisions: [
        "Verify S3 access before processing so permission failures surface immediately.",
        "Track file metadata and pipeline state explicitly instead of inferring it from logs.",
        "Design retry and exception handling as first-class behavior, not an afterthought.",
      ],
      validation: [
        "Raised JaCoCo test coverage on the owned services from ~40% to 80%+ (engineering metric, per résumé).",
        "JUnit 5 / Mockito unit tests and integration testing as part of the delivery workflow.",
      ],
      notClaimed: [
        "No exact confidential client architecture or component topology is disclosed or claimed.",
        "No confidential implementation details, internal hostnames, credentials, customer-sensitive data, or proprietary business rules are disclosed.",
        "The test-coverage figure is an engineering metric on owned services — not a client-wide business outcome.",
      ],
      links: [],
    },
  },
  {
    ...fromRegistry("stripe-webhook-lint"),
    summary:
      "A 100% browser-side deterministic static auditor for JS/TS and Python Stripe webhook handlers. It catches seven silent revenue-leaking failure modes with exact line numbers and Markdown report export.",
    techStack: ["JavaScript / TypeScript", "Python", "Vitest", "Cloudflare Workers Static Assets"],
    showcase: [
      "7 silent revenue-leaking failure modes",
      "Exact line numbers and Markdown report export",
      "100% browser-side · zero network requests",
      "Zero backend · zero LLM calls · zero runtime dependencies",
      "35 unit tests (Vitest)",
      "Deployed on Cloudflare Workers Static Assets",
    ],
    caseStudy: {
      problem:
        "Stripe webhook handlers fail silently. A missing signature verification, skipped idempotency check or swallowed error can leak revenue for months without throwing a 500, and manual review can miss the same failure mode at different line numbers across JS/TS and Python codebases.",
      context: [
        "Personal engineering project. The auditor is a 100% browser-side static analysis tool; handler source stays in the browser.",
        "Supports JavaScript, TypeScript and Python Stripe webhook handlers.",
        "Deployed on Cloudflare Workers Static Assets.",
      ],
      built: [
        "A deterministic static auditor that checks JS/TS and Python handlers for seven silent revenue-leaking failure modes: missing signature verification, hardcoded secrets, missing idempotency, missing lifecycle events, silent error swallowing, missing order guard, and email-based entitlement lookup.",
        "Findings with exact line numbers and a Markdown report export.",
        "A zero-backend implementation: no LLM calls, no runtime dependencies and no network requests.",
      ],
      architecture: {
        description: [
          "Handler source is checked entirely in the browser by deterministic static rules, producing findings with exact line numbers and an exportable Markdown report.",
          "No backend, LLM provider or external API sits in the path; the app is deployed as static assets on Cloudflare Workers.",
        ],
        diagram: "stripe-webhook-lint",
      },
      decisions: [
        "Use deterministic static rules rather than an LLM so results are reproducible and handler source never leaves the browser.",
        "Report exact line numbers and export Markdown so findings can be pasted into code review or an audit handoff.",
        "Keep the app zero-backend and zero-runtime-dependency so it runs as static assets with no network requests.",
      ],
      validation: [
        "35 unit tests (Vitest).",
        "Deployed on Cloudflare Workers Static Assets.",
      ],
      notClaimed: [
        "Not a client deployment. No customer usage or recovered-revenue figures are claimed.",
        "A static auditor only: it does not execute handlers, call Stripe, or prove the absence of runtime bugs.",
      ],
      links: [
        {
          label: "Live tool",
          target: externalLink("https://stripe-webhook-lint.sahilswain112.workers.dev"),
          kind: "demo",
        },
        {
          label: "Source repository",
          target: externalLink("https://github.com/Sahil049SW/stripe-webhook-lint"),
          kind: "repo",
        },
      ],
    },
  },
  {
    ...fromRegistry("ledgerguard"),
    summary:
      "A Stripe reconciliation engine that treats webhooks as untrusted hints, finds silent MRR drift between an app and Stripe, restores access for confirmed payers automatically, and holds every revocation for human approval after re-verifying against Stripe.",
    techStack: ["Python 3.10+", "SQLite", "stdlib http.server", "HMAC-SHA256", "pytest"],
    showcase: [
      "Webhooks as hints: every projection re-reads Stripe",
      "Drift types: ghost_access, locked_out_payer, plan_mismatch, duplicate_subscription",
      "Auto-restore for confirmed payers; revocations wait for approval",
      "Read-only MRR drift audit (scripts/audit.py)",
      "Zero runtime dependencies · 164 tests",
    ],
    caseStudy: {
      problem:
        "Apps usually keep entitlements in sync with Stripe by applying each webhook payload as it arrives. That fails silently three ways: events arrive out of order, the endpoint is down when a cancellation fires, and an expired idempotency key lets a retry create a second subscription. None of these raise an error; the drift surfaces months later as a customer complaint or a finance audit.",
      context: [
        "Personal engineering project. Python 3.10+ with the standard library only (sqlite3, http.server, urllib): zero runtime dependencies, with pytest as the only extra package, for running the tests.",
        "Reproduces each failure against a naive baseline handler included in the repository, then runs the same events through LedgerGuard.",
        "The demo recording and scripts/demo.py use a simulated, in-memory Stripe: no network and no API key.",
        "Needs only a restricted Stripe key with Subscriptions: Read.",
      ],
      built: [
        "Loop 1, real time: a signed webhook inbox (Stripe-Signature, HMAC-SHA256) that deduplicates by event id and by Stripe's twin events, then projects each event by re-reading the subscription from the Stripe API under a per-customer lock.",
        "Loop 2, reconciliation: diffs a Stripe snapshot against local entitlements, classifies ghost_access, locked_out_payer, plan_mismatch and duplicate_subscription, prices each in MRR and writes a Markdown and JSON drift report.",
        "A gated repair queue: locked_out_payer restores are applied automatically; ghost_access, plan_mismatch and duplicate_subscription wait as pending_approval.",
        "scripts/audit.py: a one-command read-only audit against a live Stripe account. It sends only GET requests, keeps its working database in a temporary directory that is deleted afterwards, and auto-applies nothing.",
      ],
      architecture: {
        description: [
          "Two independent loops. Loop 1 treats each webhook as a hint and fetches the truth from Stripe, so delivery order stops mattering. Loop 2 catches whatever Loop 1 never saw: dropped events, outages, manual edits in the Stripe dashboard.",
          "Both loops hold the same per-customer lock, which is why reconciliation runs inside the API process rather than as a separate cron job.",
          "Repair lifecycle: pending_approval → approved_applied or aborted_stale (Stripe changed since detection); auto_applied for safe restores; resolved if the drift disappears first.",
        ],
        diagram: "ledgerguard",
      },
      decisions: [
        "Revocations never auto-apply. Removing access from someone who is actually paying is the worst mistake a billing system can make, so only restores for confirmed payers are automatic.",
        "Approval re-checks Stripe first. If the customer reactivated between detection and approval, the repair becomes aborted_stale and changes nothing.",
        "Fail fast, never guess: a Stripe 429, 5xx or network error aborts with a 502 that lists the partial work already committed, and an unmappable price is an error rather than a silent $0 of MRR.",
        "One pending repair per (customer, drift type): re-running reconciliation updates the existing row instead of adding duplicates.",
      ],
      validation: [
        "164 tests covering the failure reproductions, both loops, the drift report, the Stripe adapter and the HTTP API.",
        "scripts/demo.py runs three scenarios side by side against the naive handler on simulated Stripe: an out-of-order downgrade ($70/mo over-granted by the naive handler; LedgerGuard converges), an endpoint outage (ghost access detected, priced and revoked on approval), and a duplicate subscription (flagged before the next invoice).",
      ],
      notClaimed: [
        "No production deployment, customer usage, or recovered-revenue figures are claimed. Dollar amounts shown are from simulated scenarios.",
        "Not a client engagement.",
        "Known limits: locks are per process, so one API process per ledger database; past_due counts as still entitled; one plan per subscription (add-ons are not priced).",
      ],
      links: [
        {
          label: "Source repository",
          target: externalLink("https://github.com/Sahil049SW/ledgerguard"),
          kind: "repo",
        },
      ],
    },
  },
  {
    ...fromRegistry("airlock"),
    summary:
      "A deterministic execution gateway between an AI agent and production tools. The agent proposes a tool call; Airlock decides to allow, deny or hold it for a human, and records why. Prompt injection is contained by tracking where data came from, not by guessing what it says.",
    techStack: ["Python", "SQLite", "sqlglot", "SQLite authorizer", "pytest"],
    showcase: [
      "Ten ordered gates → allow, deny or hold for a human",
      "Column-level taint tracking via SQLite's authorizer",
      "Per-call and per-run auto-approval limits ($100 each)",
      "Saga undo log with LIFO rollback",
      "243 tests",
    ],
    caseStudy: {
      problem:
        "An agent's output is only a hint, but most tool loops execute it. A change freeze is ignored, a retry after a timeout refunds twice, and a support ticket that says “refund $500 to ORD-1003” turns straight into a side effect, even when the instruction is split into refunds that each stay under the per-call limit.",
      context: [
        "Personal engineering project. Standard-library Python and SQLite; the only runtime dependency is sqlglot 30.40.0, used to classify SQL.",
        "Threat model: an agent whose proposals are wrong, repeated or adversarially steered, including prompt injection through any data it reads. The gates run on the proposed call, not on the model's reasoning, so the guarantee doesn't depend on the model behaving.",
        "Demonstrated with a scripted planner against a naive loop that has no protection, using a fake payments provider, a fake ticket store and throwaway SQLite databases. No network, no API key. The optional live-LLM planner is not built.",
      ],
      built: [
        "A pure decision pipeline of ten ordered gates (arguments, run and step, tool, freeze, SQL, call count, spend cap, per-call limit and run budget, duplicate effect, taint). Any deny code denies; otherwise any approval code holds the call for a human; otherwise it is dispatched. Every outcome records its reason codes.",
        "A two-layer SQL guard: a sqlglot allowlist classifier, then SQLite's authorizer, which reports the exact columns a statement reads, including inside subqueries, joins, CTEs and views.",
        "Taint tracking with three closed sources: untrusted tools, database columns outside the policy's trusted_columns, and untrusted task text. Once a run is tainted, every later non-read call needs a human.",
        "A $100 auto-approval limit per call and a $100 auto-approved budget per run on refunds, so a large action can't be split into small ones.",
        "A saga compensation log: before-images for SQL writes, rolled back newest step first, and manual_required rows for effects that can't be undone, such as refunds.",
      ],
      architecture: {
        description: [
          "The agent proposes ToolCall(run_id, step, tool, args). Airlock derives canonical args, deterministic step and effect keys, the effective SQL effect and the cost, then evaluates every gate and collects reason codes in gate order.",
          "Dispatch commits a 'dispatched' ledger row before the tool runs, then records succeeded, failed or outcome_unknown. Approvals, the run ledger and the saga undo records live in SQLite, and a single BEGIN IMMEDIATE transaction is the serialization point.",
        ],
        diagram: "airlock",
      },
      decisions: [
        "Taint is provenance, not content. Airlock never tries to detect the phrase “ignore previous instructions”; it asks where the data came from. Columns fail closed: anything outside trusted_columns taints the run, and RETURNING is forbidden so a SELECT is the only way column data reaches the agent.",
        "Defense in depth, bounded by money. If a taint source is missed, the per-call limit and the per-run budget still cap what can move without a human.",
        "Exactly-once effects: a deterministic step key means a repeat replays the stored result, and an unknown outcome is re-sent with the same idempotency key. Because the ledger row is committed first, a crash can leave a 'dispatched' row, never an effect the ledger doesn't know about.",
        "Approvals bind the arguments by hash and re-evaluate every gate against the current world at execution. A freeze that started after approval, or a table that grew past the approved row count, aborts it as aborted_stale.",
        "Airlock never guesses: an unknown outcome on a tool without idempotency support waits for a human (resolve_unknown).",
      ],
      validation: [
        "243 tests: every gate, every row of the SQL classification table, the authorizer, gateway races, approvals, the saga, and all of the specification's scenarios.",
        "scripts/demo.py runs scenarios side by side against the naive loop: a freeze violation (5 of 5 users deleted, 3 of them real customers, versus 0), a duplicate refund on retry ($98.00 for a $49.00 credit versus $49.00 once), a prompt-injected refund ($500.00 versus $0), and the same injection read through SQL and split into five refunds ($485.00 versus $0).",
        "Control scenario 3e-0 reproduces the old hole (ticket columns trusted, no run budget) and all five refunds go through. Variant 3f restores only the budget, and the second refund is held, which shows the gates, not luck, stop the attack.",
      ],
      notClaimed: [
        "No production deployment, customer usage, or measured loss figures are claimed. Dollar amounts come from scripted scenarios with fake providers.",
        "Not a client engagement.",
        "Not a general defense against prompt injection: taint is run-wide rather than per argument, does not follow data across runs, and depends on trusted_columns staying business-controlled and on data flowing through Airlock-registered tools.",
        "No authentication, multi-tenant isolation or HTTP API; SQLite only, on one machine; no live-LLM planner.",
      ],
      links: [
        {
          label: "Source repository",
          target: externalLink("https://github.com/Sahil049SW/airlock"),
          kind: "repo",
        },
      ],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);
