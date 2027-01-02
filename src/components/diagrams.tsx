import type { DiagramKey } from "@/lib/types";

/**
 * Inline SVG architecture diagrams — evidence over decoration
 * (design system). All render at pattern level only; no internal
 * hostnames, credentials, or proprietary detail (approved public content).
 */

const box = {
  fill: "var(--surface-2)",
  stroke: "var(--border)",
} as const;

const accentStroke = "var(--accent)";
const textFill = "var(--fg)";
const mutedFill = "var(--fg-muted)";

function Arrow({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label?: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={mutedFill} strokeWidth="1" markerEnd="url(#arrowhead)" />
      {label && (
        <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 4} textAnchor="middle" fontSize="8.5" fill={mutedFill} fontFamily="inherit">
          {label}
        </text>
      )}
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <marker id="arrowhead" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 z" fill={mutedFill} />
      </marker>
    </defs>
  );
}

function Box({ x, y, w, h, title, sub, accent }: { x: number; y: number; w: number; h: number; title: string; sub?: string; accent?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={box.fill} stroke={accent ? accentStroke : box.stroke} strokeWidth={accent ? 1.5 : 1} />
      <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 3} textAnchor="middle" fontSize="10" fill={textFill} fontFamily="inherit">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 10} textAnchor="middle" fontSize="8" fill={mutedFill} fontFamily="inherit">
          {sub}
        </text>
      )}
    </g>
  );
}

function ControlPlaneDiagram() {
  return (
    <svg viewBox="0 0 640 240" className="h-auto w-full font-mono" role="img"
      aria-label="Architecture: the model proposes operations; the framework verifies them, requires human approval for risky operations, executes, and writes an audit trail">
      <Defs />
      <Box x={10} y={85} w={110} h={52} title="Model" sub="reasoning only" />
      <Box x={180} y={20} w={130} h={44} title="Planner" sub="objective → ops" />
      <Box x={180} y={150} w={130} h={44} title="Policy / Verify" sub="scope · risk" />
      <Box x={370} y={85} w={120} h={52} title="Human checkpoint" sub="approve / reject" accent />
      <Box x={540} y={20} w={90} h={44} title="Executor" />
      <Box x={540} y={150} w={90} h={44} title="Audit trail" />

      <Arrow x1={120} y1={100} x2={180} y2={48} label="proposal" />
      <Arrow x1={245} y1={64} x2={245} y2={150} label="candidate op" />
      <Arrow x1={310} y1={172} x2={400} y2={137} label="verified" />
      <Arrow x1={490} y1={100} x2={540} y2={48} label="approved" />
      <Arrow x1={585} y1={64} x2={585} y2={150} label="recorded" />
      <Arrow x1={430} y1={137} x2={540} y2={172} label="rejected" />
      <text x={10} y={225} fontSize="9" fill={mutedFill} fontFamily="inherit">
        The model is not the framework. The framework controls the model.
      </text>
    </svg>
  );
}

function ReviewWorkflowDiagram() {
  const steps = ["Service completed", "Customer recorded", "Follow-up scheduled", "Neutral review request", "Event tracked"];

  return (
    <div
      className="font-mono"
      role="img"
      aria-label="Workflow: service completed, customer recorded, follow-up scheduled, neutral review request sent, event tracked"
    >
      <div
        aria-hidden="true"
        className="grid min-w-[640px] grid-cols-[minmax(104px,1fr)_20px_minmax(104px,1fr)_20px_minmax(104px,1fr)_20px_minmax(104px,1fr)_20px_minmax(104px,1fr)] items-stretch"
      >
        {steps.map((step, i) => (
          <div key={step} className="contents">
            <div
              className={`flex min-h-16 min-w-0 items-center justify-center border px-3 py-3 text-center text-xs leading-snug ${
                i === 3 ? "border-accent bg-accent-soft text-fg" : "border-border bg-surface-2 text-fg"
              }`}
            >
              {step}
            </div>
            {i < steps.length - 1 && (
              <div className="relative h-px self-center bg-fg-muted after:absolute after:-right-0.5 after:top-1/2 after:h-2 after:w-2 after:-translate-y-1/2 after:rotate-45 after:border-r after:border-t after:border-fg-muted" />
            )}
          </div>
        ))}
      </div>
      <p className="mt-4 text-[10px] leading-relaxed text-fg-muted">
        Every customer receives the same neutral request. No sentiment-based gating.
      </p>
    </div>
  );
}

function IssDataLakeDiagram() {
  return (
    <svg viewBox="0 0 640 250" className="h-auto w-full font-mono" role="img"
      aria-label="Generalized public engineering pattern for the CitiBank case study: secure file ingestion, S3 access verification, metadata and pipeline tracking, service orchestration, retries, persistence and migrations, with Kafka and deployment technologies shown only as résumé-supported context. This is not an exact client topology.">
      <text x={10} y={22} fontSize="9" fill={mutedFill} fontFamily="inherit" letterSpacing="1.5">
        GENERALIZED PUBLIC PATTERN · NOT CLIENT TOPOLOGY
      </text>
      <Box x={10} y={48} w={140} h={52} title="File ingestion" sub="secure intake" />
      <Box x={170} y={48} w={140} h={52} title="Access verification" sub="S3 permissions" accent />
      <Box x={330} y={48} w={140} h={52} title="Metadata tracking" sub="pipeline lifecycle" />
      <Box x={490} y={48} w={140} h={52} title="Service orchestration" sub="upload · trigger" />
      <Box x={10} y={125} w={140} h={52} title="Reliability" sub="retry · exceptions" />
      <Box x={170} y={125} w={140} h={52} title="Persistence" sub="MySQL · Flyway" />
      <Box x={330} y={125} w={140} h={52} title="Messaging context" sub="Apache Kafka" />
      <Box x={490} y={125} w={140} h={52} title="Delivery context" sub="Helm · ECS · Autosys" />
      <text x={10} y={220} fontSize="9" fill={mutedFill} fontFamily="inherit">
        Résumé-supported responsibilities and technology context only.
      </text>
      <text x={10} y={236} fontSize="9" fill={mutedFill} fontFamily="inherit">
        Connections, hosts, and internal deployment topology are intentionally not shown.
      </text>
    </svg>
  );
}

function StripeWebhookLintDiagram() {
  return (
    <svg viewBox="0 0 640 180" className="h-auto w-full font-mono" role="img"
      aria-label="Stripe Webhook Lint architecture: JS/TS or Python handler source is checked in the browser by deterministic rules for seven failure modes, producing findings with exact line numbers and a Markdown report; there is no backend, LLM or network request.">
      <Defs />
      <Box x={4} y={62} w={128} h={50} title="Handler source" sub="JS / TS / Python" />
      <Box x={172} y={50} w={160} h={74} title="Browser-side rules" sub="7 deterministic checks" accent />
      <Box x={372} y={35} w={128} h={44} title="Findings" sub="exact line numbers" />
      <Box x={372} y={107} w={128} h={44} title="Markdown report" sub="copy / export" />
      <Box x={540} y={62} w={96} h={50} title="Static site" sub="no network" />
      <Arrow x1={132} y1={87} x2={172} y2={87} />
      <Arrow x1={332} y1={74} x2={372} y2={58} />
      <Arrow x1={332} y1={100} x2={372} y2={128} />
      <text x={4} y={155} fontSize="9" fill={mutedFill} fontFamily="inherit">
        Zero backend · zero LLM calls · zero runtime dependencies · zero network requests.
      </text>
    </svg>
  );
}

function WebhookTriageDiagram() {
  return (
    <svg viewBox="0 0 640 240" className="h-auto w-full font-mono" role="img"
      aria-label="Architecture: a provider posts a webhook; intake verifies it, stores it once and answers 202; a worker claims queued events from SQLite and triages them with an LLM, falling back to rules on failure, then records the result">
      <Defs />
      <Box x={10} y={95} w={95} h={50} title="Provider" sub="GitHub · any source" />
      <Box x={140} y={95} w={110} h={50} title="Intake" sub="verify · dedupe" accent />
      <Box x={285} y={95} w={115} h={50} title="SQLite queue" sub="status · attempts" />
      <Box x={435} y={95} w={85} h={50} title="Worker" sub="background" />
      <Box x={545} y={25} w={85} h={44} title="LLM" sub="OpenAI-compatible" />
      <Box x={545} y={170} w={85} h={44} title="Rules" sub="fallback" />

      <Arrow x1={105} y1={110} x2={140} y2={110} label="POST" />
      <Arrow x1={140} y1={132} x2={105} y2={132} label="202" />
      <Arrow x1={250} y1={110} x2={285} y2={110} label="once" />
      <Arrow x1={400} y1={110} x2={435} y2={110} label="claim" />
      <Arrow x1={435} y1={132} x2={400} y2={132} label="result" />
      <Arrow x1={520} y1={100} x2={545} y2={55} label="triage" />
      <Arrow x1={520} y1={140} x2={545} y2={185} label="on failure" />
      <text x={285} y={168} fontSize="8.5" fill={mutedFill} fontFamily="inherit">
        on restart: requeue unfinished
      </text>
      <text x={10} y={232} fontSize="9" fill={mutedFill} fontFamily="inherit">
        Accept fast, store once, triage in the background, recover after a crash.
      </text>
    </svg>
  );
}

function LedgerGuardDiagram() {
  return (
    <svg viewBox="0 0 640 250" className="h-auto w-full font-mono" role="img"
      aria-label="LedgerGuard architecture. Loop 1, real time: a Stripe webhook is verified and deduplicated, then the subscription is re-read from Stripe under a per-customer lock and projected into local entitlements. Loop 2, reconciliation: a Stripe snapshot is diffed against local entitlements into a repair queue; restores for confirmed payers are applied automatically, while revocations are held for human approval and re-checked against Stripe before they are applied.">
      <Defs />
      <text x={4} y={22} fontSize="9" fill={mutedFill} fontFamily="inherit" letterSpacing="1.5">
        LOOP 1 · REAL TIME · THE WEBHOOK IS A HINT
      </text>
      <Box x={4} y={34} w={128} h={48} title="Stripe webhook" sub="a hint, never the truth" />
      <Box x={172} y={34} w={128} h={48} title="Verify + dedup" sub="HMAC-SHA256 · inbox" />
      <Box x={340} y={34} w={128} h={48} title="Re-read Stripe API" sub="per-customer lock" accent />
      <Box x={508} y={34} w={128} h={48} title="Local entitlements" sub="plan · status · MRR" />
      <Arrow x1={132} y1={58} x2={172} y2={58} />
      <Arrow x1={300} y1={58} x2={340} y2={58} />
      <Arrow x1={468} y1={58} x2={508} y2={58} />

      <text x={4} y={118} fontSize="9" fill={mutedFill} fontFamily="inherit" letterSpacing="1.5">
        LOOP 2 · RECONCILIATION · CATCHES WHAT LOOP 1 NEVER SAW
      </text>
      <Box x={4} y={150} w={128} h={48} title="Reconcile" sub="Stripe snapshot vs local" />
      <Box x={172} y={150} w={128} h={48} title="Repair queue" sub="drift priced in MRR" accent />
      <Box x={340} y={128} w={128} h={44} title="Restore payers" sub="locked_out_payer · auto" />
      <Box x={340} y={184} w={128} h={44} title="Revocations held" sub="pending_approval" />
      <Box x={508} y={184} w={128} h={44} title="Approve + re-check" sub="applied or aborted_stale" />
      <Arrow x1={132} y1={174} x2={172} y2={174} />
      <Arrow x1={300} y1={166} x2={340} y2={150} />
      <Arrow x1={300} y1={182} x2={340} y2={206} />
      <Arrow x1={468} y1={206} x2={508} y2={206} />
      <text x={4} y={244} fontSize="9" fill={mutedFill} fontFamily="inherit">
        Revocations never auto-apply. Fail fast, never guess.
      </text>
    </svg>
  );
}

function AirlockDiagram() {
  return (
    <svg viewBox="0 0 640 270" className="h-auto w-full font-mono" role="img"
      aria-label="Airlock architecture. An agent proposes a tool call. Ten ordered gates are all evaluated and collect reason codes. Any deny code denies the call; otherwise any approval code holds it for a human, whose decision binds the arguments by hash and re-runs every gate; otherwise the call is dispatched, with a ledger row committed before the tool runs. The run ledger, approval queue and saga undo log persist in SQLite.">
      <Defs />
      <Box x={4} y={97} w={110} h={50} title="Agent proposes" sub="ToolCall(run, step)" />
      <Box x={150} y={82} w={150} h={80} title="Gates G0–G9" sub="ordered, all evaluated" accent />
      <Box x={340} y={24} w={130} h={44} title="DENIED" sub="any deny code" />
      <Box x={340} y={100} w={130} h={44} title="HOLD FOR HUMAN" sub="any approval code" />
      <Box x={340} y={176} w={130} h={44} title="DISPATCH" sub="ledger first, then tool" />
      <Box x={508} y={100} w={128} h={44} title="Human decision" sub="args_hash · gates re-run" />
      <Box x={508} y={176} w={128} h={44} title="Tools" sub="sql · refund · tickets" />
      <Arrow x1={114} y1={122} x2={150} y2={122} />
      <Arrow x1={300} y1={110} x2={340} y2={46} />
      <Arrow x1={300} y1={122} x2={340} y2={122} />
      <Arrow x1={300} y1={134} x2={340} y2={198} />
      <Arrow x1={470} y1={122} x2={508} y2={122} />
      <Arrow x1={470} y1={198} x2={508} y2={198} />
      <text x={4} y={242} fontSize="9" fill={mutedFill} fontFamily="inherit">
        G0 args · G1 run · G2 tool · G3 freeze · G4 sql · G5 calls · G6 cap · G7 limit/budget · G8 dup · G9 taint
      </text>
      <text x={4} y={258} fontSize="9" fill={mutedFill} fontFamily="inherit">
        Run ledger, approval queue and saga undo log persist in SQLite.
      </text>
    </svg>
  );
}

const diagramLabels: Record<DiagramKey, string> = {
  "control-plane": "AI Agent Control Plane architecture diagram",
  "review-workflow": "Customer follow-up workflow diagram",
  "iss-data-lake": "Generalized CitiBank engineering pattern diagram",
  "stripe-webhook-lint": "Stripe Webhook Lint static auditor architecture diagram",
  "webhook-triage": "AI webhook triage architecture diagram",
  ledgerguard: "LedgerGuard reconciliation architecture diagram",
  airlock: "Airlock execution gateway architecture diagram",
};

export function Diagram({ name }: { name: DiagramKey }) {
  let diagram: React.ReactNode;
  switch (name) {
    case "control-plane":
      diagram = <ControlPlaneDiagram />;
      break;
    case "review-workflow":
      diagram = <ReviewWorkflowDiagram />;
      break;
    case "iss-data-lake":
      diagram = <IssDataLakeDiagram />;
      break;
    case "stripe-webhook-lint":
      diagram = <StripeWebhookLintDiagram />;
      break;
    case "webhook-triage":
      diagram = <WebhookTriageDiagram />;
      break;
    case "ledgerguard":
      diagram = <LedgerGuardDiagram />;
      break;
    case "airlock":
      diagram = <AirlockDiagram />;
      break;
  }

  return (
    <div
      className="max-w-full min-w-0 overflow-x-auto"
      role="region"
      aria-label={`${diagramLabels[name]}; scroll horizontally to inspect it at a readable size`}
      tabIndex={0}
    >
      <div className="min-w-[560px]">{diagram}</div>
      <p className="mt-2 text-[11px] text-fg-muted sm:hidden">
        Scroll horizontally to inspect the diagram at a readable size.
      </p>
    </div>
  );
}
