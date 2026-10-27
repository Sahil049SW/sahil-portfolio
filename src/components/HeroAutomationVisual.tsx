import { cx } from "@/lib/cx";

/**
 * Cinematic abstract 3D visual representing AI automation and agentic systems.
 * Features a commanding multi-tiered policy governance monolith, directional
 * conduit rails, human-in-the-loop decision satellite, and elevated telemetry.
 * Pure SVG geometry with layered CSS 3D transforms, hardware-composited
 * scroll-driven timeline, ambient fallback, and complete reduced-motion support.
 * Decorative only — aria-hidden="true" and pointer-events-none.
 */
export function HeroAutomationVisual({ className }: { className?: string }) {
  return (
    <div
      className={cx(
        "relative flex w-full max-w-[620px] lg:max-w-none items-center justify-center select-none pointer-events-none",
        className,
      )}
      aria-hidden="true"
      role="presentation"
    >
      {/* Atmospheric depth glow — focused around the central decision core */}
      <div
        className="absolute inset-0 -z-10 rounded-full blur-3xl opacity-60 dark:opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 46%, var(--accent-soft) 0%, transparent 70%)",
        }}
      />

      {/* Secondary accent lighting pool */}
      <div
        className="absolute top-1/4 right-1/4 w-48 h-48 -z-10 rounded-full blur-2xl opacity-30 dark:opacity-25"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        }}
      />

      {/* 3D Perspective Scene Container */}
      <div className="hero-3d-scene w-full h-full relative flex items-center justify-center">
        <div className="hero-3d-stage relative w-full aspect-[5/4] max-w-[580px] lg:max-w-[620px]">

          {/* ======================================================== */}
          {/* Layer 1: Substrate / Data Horizon Plane (translateZ: -35px) */}
          {/* ======================================================== */}
          <div className="hero-3d-layer hero-3d-layer-floor absolute inset-0">
            <svg
              viewBox="0 0 600 480"
              className="w-full h-full overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="hero-iso-subgrid"
                  width="48"
                  height="28"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 48 14 L 24 28 L 0 14 Z"
                    fill="none"
                    stroke="var(--grid-line)"
                    strokeWidth="0.85"
                  />
                </pattern>
                <radialGradient id="subgrid-mask-grad" cx="50%" cy="46%" r="52%">
                  <stop offset="0%" stopColor="white" stopOpacity="0.85" />
                  <stop offset="65%" stopColor="white" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </radialGradient>
                <mask id="subgrid-mask">
                  <rect width="600" height="480" fill="url(#subgrid-mask-grad)" />
                </mask>

                {/* Subtle foundation plinth gradient */}
                <linearGradient id="plinth-surface" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--surface)" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="var(--surface-2)" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* Isometric grid texture */}
              <rect
                width="600"
                height="480"
                fill="url(#hero-iso-subgrid)"
                mask="url(#subgrid-mask)"
              />

              {/* Foundation Plinth — Structural Ground Plate */}
              <polygon
                points="300,50 560,195 300,430 40,195"
                fill="url(#plinth-surface)"
                stroke="var(--border)"
                strokeWidth="1.5"
                strokeDasharray="8 6"
                opacity="0.45"
              />

              {/* Inner perimeter concentric circuit border */}
              <polygon
                points="300,105 490,210 300,370 110,210"
                fill="none"
                stroke="var(--border)"
                strokeWidth="1"
                opacity="0.4"
              />

              {/* Coordinate axis crosshairs */}
              <line x1="300" y1="50" x2="300" y2="105" stroke="var(--border)" strokeWidth="1" opacity="0.4" />
              <line x1="300" y1="370" x2="300" y2="430" stroke="var(--border)" strokeWidth="1" opacity="0.4" />
              <line x1="40" y1="195" x2="110" y2="210" stroke="var(--border)" strokeWidth="1" opacity="0.4" />
              <line x1="490" y1="210" x2="560" y2="195" stroke="var(--border)" strokeWidth="1" opacity="0.4" />
            </svg>
          </div>

          {/* ======================================================== */}
          {/* Layer 2: Routing Conduits & Terminal Nodes (translateZ: 0px) */}
          {/* ======================================================== */}
          <div className="hero-3d-layer hero-3d-layer-pathways absolute inset-0">
            <svg
              viewBox="0 0 600 480"
              className="w-full h-full overflow-visible font-mono"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="conduit-stream-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--border)" />
                  <stop offset="50%" stopColor="var(--accent)" />
                  <stop offset="100%" stopColor="var(--border)" />
                </linearGradient>
              </defs>

              {/* Primary Conduit Rails (Dual-line bus) */}
              {/* Event Ingestion Bus: (80, 200) -> (190, 140) -> (300, 195) */}
              <path
                d="M 80,200 L 190,140 L 300,195"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2.5"
                opacity="0.6"
              />
              <path
                d="M 80,200 L 190,140 L 300,195"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeDasharray="16 160"
                className="hero-pulse-conduit-1"
              />

              {/* State Polling Bus: (120, 320) -> (220, 270) -> (300, 195) */}
              <path
                d="M 120,320 L 220,270 L 300,195"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2.5"
                opacity="0.6"
              />
              <path
                d="M 120,320 L 220,270 L 300,195"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeDasharray="14 140"
                className="hero-pulse-conduit-2"
              />

              {/* Main Supervised Highway: Core (300, 195) -> Checkpoint (440, 265) */}
              <path
                d="M 300,195 L 440,265"
                fill="none"
                stroke="var(--border)"
                strokeWidth="4"
                opacity="0.5"
              />
              <path
                d="M 300,195 L 440,265"
                fill="none"
                stroke="url(#conduit-stream-grad)"
                strokeWidth="3"
              />
              <path
                d="M 300,195 L 440,265"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="3.5"
                strokeDasharray="22 100"
                className="hero-pulse-conduit-3"
              />

              {/* Outbound Dispatch: Checkpoint (440, 265) -> Exec Hub (520, 210) */}
              <path
                d="M 440,265 L 520,210"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2.5"
                opacity="0.6"
              />
              <path
                d="M 440,265 L 520,210"
                fill="none"
                stroke="var(--ok)"
                strokeWidth="2.5"
                strokeDasharray="12 120"
                className="hero-pulse-conduit-2"
              />

              {/* Outbound Audit Conduit: Checkpoint (440, 265) -> Audit Vault (400, 360) */}
              <path
                d="M 440,265 L 480,320 L 400,360"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2"
                strokeDasharray="5 5"
                opacity="0.5"
              />

              {/* Terminal Hub 1: Event Ingestion (Left Horizon) */}
              <g transform="translate(80, 200)">
                <polygon
                  points="0,-12 16,-3 0,6 -16,-3"
                  fill="var(--surface)"
                  stroke="var(--border)"
                  strokeWidth="1.5"
                />
                <polygon
                  points="-16,-3 0,6 0,16 -16,7"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <polygon
                  points="0,6 16,-3 16,7 0,16"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <circle cx="0" cy="-3" r="3" fill="var(--fg-muted)" />
                <text x="0" y="-18" textAnchor="middle" fontSize="9" fill="var(--fg-muted)" fontWeight="600" letterSpacing="0.08em">
                  INGEST
                </text>
              </g>

              {/* Terminal Hub 2: State Telemetry (Lower Left) */}
              <g transform="translate(120, 320)">
                <polygon
                  points="0,-10 14,-2 0,5 -14,-2"
                  fill="var(--surface)"
                  stroke="var(--border)"
                  strokeWidth="1.5"
                />
                <polygon
                  points="-14,-2 0,5 0,13 -14,6"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <polygon
                  points="0,5 14,-2 14,6 0,13"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <circle cx="0" cy="-2" r="2.5" fill="var(--accent)" opacity="0.8" />
                <text x="0" y="24" textAnchor="middle" fontSize="8.5" fill="var(--fg-muted)" fontWeight="500" letterSpacing="0.05em">
                  TELEMETRY
                </text>
              </g>

              {/* Terminal Hub 3: Execution Dispatch (Right Horizon) */}
              <g transform="translate(520, 210)">
                <polygon
                  points="0,-14 18,-4 0,7 -18,-4"
                  fill="var(--surface)"
                  stroke="var(--ok)"
                  strokeWidth="2"
                />
                <polygon
                  points="-18,-4 0,7 0,18 -18,7"
                  fill="var(--surface-2)"
                  stroke="var(--ok)"
                  strokeWidth="1"
                  opacity="0.8"
                />
                <polygon
                  points="0,7 18,-4 18,7 0,18"
                  fill="var(--surface-2)"
                  stroke="var(--ok)"
                  strokeWidth="1"
                  opacity="0.6"
                />
                <circle cx="0" cy="-4" r="3.5" fill="var(--ok)" className="cp-pulse" />
                <text x="0" y="-20" textAnchor="middle" fontSize="9" fill="var(--ok)" fontWeight="700" letterSpacing="0.08em">
                  DISPATCH
                </text>
              </g>

              {/* Terminal Hub 4: Immutable Audit Vault (Lower Right) */}
              <g transform="translate(400, 360)">
                <polygon
                  points="0,-11 15,-3 0,5 -15,-3"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                />
                <polygon
                  points="-15,-3 0,5 0,14 -15,6"
                  fill="var(--surface-2)"
                  stroke="var(--accent)"
                  strokeWidth="1"
                  opacity="0.8"
                />
                <polygon
                  points="0,5 15,-3 15,6 0,14"
                  fill="var(--surface-2)"
                  stroke="var(--accent)"
                  strokeWidth="1"
                  opacity="0.6"
                />
                <circle cx="0" cy="-3" r="2.5" fill="var(--accent)" />
                <text x="0" y="24" textAnchor="middle" fontSize="8.5" fill="var(--fg-muted)" fontWeight="500" letterSpacing="0.05em">
                  AUDIT_LOG
                </text>
              </g>
            </svg>
          </div>

          {/* ======================================================== */}
          {/* Layer 3: Central Policy Monolith & Human Checkpoint (translateZ: 45px) */}
          {/* ======================================================== */}
          <div className="hero-3d-layer hero-3d-layer-core absolute inset-0">
            <svg
              viewBox="0 0 600 480"
              className="w-full h-full overflow-visible font-mono"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="monolith-face-left" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--surface)" />
                  <stop offset="100%" stopColor="var(--surface-2)" />
                </linearGradient>
                <linearGradient id="monolith-face-right" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--surface-2)" />
                  <stop offset="100%" stopColor="var(--border)" />
                </linearGradient>
                <linearGradient id="amber-core-glow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.25" />
                </linearGradient>
              </defs>

              {/* ======================================================== */}
              {/* PRIMARY FOCAL POINT: Central Policy Governance Monolith */}
              {/* Center point: (300, 195) */}
              {/* ======================================================== */}
              <g transform="translate(300, 195)">

                {/* Outer concentric policy boundary halo */}
                <ellipse
                  cx="0" cy="0" rx="105" ry="58"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.25"
                  strokeDasharray="8 6"
                  opacity="0.35"
                  className="hero-spin-slow"
                />

                {/* Secondary radar telemetry ring */}
                <ellipse
                  cx="0" cy="0" rx="82" ry="45"
                  fill="none"
                  stroke="var(--border)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                  opacity="0.4"
                />

                {/* --- TIER 1: Massive Foundation Platform --- */}
                {/* Top Face (Width: 160px, Span: [-80, 80]) */}
                <polygon
                  points="0,-48 80,-6 0,36 -80,-6"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                  strokeWidth="1.5"
                />
                {/* Left Shaded Face */}
                <polygon
                  points="-80,-6 0,36 0,56 -80,14"
                  fill="url(#monolith-face-left)"
                  stroke="var(--border)"
                  strokeWidth="1.25"
                />
                {/* Right Shadow Face */}
                <polygon
                  points="0,36 80,-6 80,14 0,56"
                  fill="url(#monolith-face-right)"
                  stroke="var(--border)"
                  strokeWidth="1.25"
                />

                {/* Tier 1 edge specular lines */}
                <line x1="-80" y1="-6" x2="0" y2="36" stroke="var(--border)" strokeWidth="1.5" opacity="0.8" />
                <line x1="0" y1="36" x2="80" y2="-6" stroke="var(--border)" strokeWidth="1" opacity="0.5" />

                {/* --- TIER 2: Elevated Policy Gateway Column --- */}
                {/* Top Face (Width: 116px, Span: [-58, 58]) */}
                <polygon
                  points="0,-64 58,-32 0,0 -58,-32"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                {/* Left Face (Illuminated) */}
                <polygon
                  points="-58,-32 0,0 0,22 -58,-10"
                  fill="var(--surface-2)"
                  stroke="var(--accent)"
                  strokeWidth="1.25"
                  opacity="0.85"
                />
                {/* Right Face (Shaded) */}
                <polygon
                  points="0,0 58,-32 58,-10 0,22"
                  fill="var(--surface-2)"
                  stroke="var(--accent)"
                  strokeWidth="1.25"
                  opacity="0.65"
                />

                {/* --- TIER 3: The Crown Prism / Policy Aperture --- */}
                {/* Top Prismatic Face (Width: 72px, Span: [-36, 36]) */}
                <polygon
                  points="0,-82 36,-61 0,-40 -36,-61"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                />
                {/* Left Facet */}
                <polygon
                  points="-36,-61 0,-40 0,-24 -36,-45"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  opacity="0.9"
                />
                {/* Right Facet */}
                <polygon
                  points="0,-40 36,-61 36,-45 0,-24"
                  fill="var(--surface-2)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  opacity="0.75"
                />

                {/* Central Glowing Aperture & Refraction Core */}
                <polygon
                  points="0,-72 20,-58 0,-44 -20,-58"
                  fill="url(#amber-core-glow)"
                  stroke="var(--accent)"
                  strokeWidth="1"
                />
                <circle cx="0" cy="-58" r="5" fill="var(--accent)" className="cp-pulse" />

                {/* Monolith Header Monospace Tag */}
                <rect
                  x="-50" y="-108"
                  width="100" height="19"
                  rx="2"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="1.25"
                />
                <circle cx="-38" cy="-98.5" r="2.5" fill="var(--accent)" />
                <text
                  x="2" y="-95"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fill="var(--accent)"
                  letterSpacing="0.12em"
                >
                  POLICY_GATE
                </text>
              </g>

              {/* ======================================================== */}
              {/* HUMAN CHECKPOINT SATELLITE NODE (Right quadrant) */}
              {/* Center point: (440, 265) */}
              {/* ======================================================== */}
              <g transform="translate(440, 265)">

                {/* Supervisor Halo Ring */}
                <ellipse
                  cx="0" cy="0" rx="46" ry="26"
                  fill="var(--accent-soft)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                  opacity="0.6"
                />

                {/* Checkpoint Pedestal — Top Face */}
                <polygon
                  points="0,-24 32,-7 0,10 -32,-7"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
                {/* Left Shaded Face */}
                <polygon
                  points="-32,-7 0,10 0,26 -32,9"
                  fill="var(--surface-2)"
                  stroke="var(--border)"
                  strokeWidth="1.25"
                />
                {/* Right Shaded Face */}
                <polygon
                  points="0,10 32,-7 32,9 0,26"
                  fill="var(--surface-2)"
                  stroke="var(--accent)"
                  strokeWidth="1.25"
                  opacity="0.8"
                />

                {/* Operator Gate Beacon */}
                <circle cx="0" cy="-7" r="4.5" fill="var(--ok)" className="cp-pulse" />

                {/* Checkpoint Identification Badge */}
                <rect
                  x="-48" y="36"
                  width="96" height="18"
                  rx="2"
                  fill="var(--surface)"
                  stroke="var(--border)"
                  strokeWidth="1"
                />
                <circle cx="-36" cy="45" r="2.5" fill="var(--ok)" />
                <text
                  x="4" y="48.5"
                  textAnchor="middle"
                  fontSize="8.5"
                  fill="var(--fg)"
                  fontWeight="600"
                  letterSpacing="0.08em"
                >
                  HUMAN_GATE
                </text>
              </g>
            </svg>
          </div>

          {/* ======================================================== */}
          {/* Layer 4: Volumetric Floating Telemetry & Prisms (translateZ: 90px) */}
          {/* ======================================================== */}
          <div className="hero-3d-layer hero-3d-layer-telemetry absolute inset-0">
            <svg
              viewBox="0 0 600 480"
              className="w-full h-full overflow-visible font-mono"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Floating Status Badge 1: VERIFIED STATUS (Hovering above left bridge) */}
              <g transform="translate(200, 85)">
                {/* Inner group owns the CSS float animation so it never
                    overrides the outer group's positioning transform. */}
                <g className="hero-float-subtle">
                  <rect
                    x="-50" y="-13"
                    width="100" height="26"
                    rx="3"
                    fill="var(--surface)"
                    stroke="var(--ok)"
                    strokeWidth="1.5"
                    filter="drop-shadow(0 4px 12px rgba(0,0,0,0.12))"
                  />
                  <circle cx="-34" cy="0" r="3.5" fill="var(--ok)" />
                  <text x="-20" y="4" fill="var(--ok)" fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
                    VERIFIED
                  </text>
                  {/* Elevation drop-pin line */}
                  <line x1="0" y1="13" x2="0" y2="40" stroke="var(--ok)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                  <circle cx="0" cy="40" r="2" fill="var(--ok)" opacity="0.7" />
                </g>
              </g>

              {/* Floating Status Badge 2: SUPERVISED EXEC (Hovering above right highway) */}
              <g transform="translate(485, 125)">
                {/* Inner group owns the CSS float animation so it never
                    overrides the outer group's positioning transform. */}
                <g className="hero-float-subtle-delay">
                  <rect
                    x="-58" y="-13"
                    width="116" height="26"
                    rx="3"
                    fill="var(--surface)"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    filter="drop-shadow(0 4px 12px rgba(0,0,0,0.12))"
                  />
                  <circle cx="-42" cy="0" r="3.5" fill="var(--accent)" />
                  <text x="-28" y="4" fill="var(--accent)" fontSize="10.5" fontWeight="700" letterSpacing="0.06em">
                    SUPERVISED
                  </text>
                  {/* Elevation drop-pin line */}
                  <line x1="0" y1="13" x2="0" y2="45" stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
                  <circle cx="0" cy="45" r="2" fill="var(--accent)" opacity="0.7" />
                </g>
              </g>

              {/* Vertical telemetry probe at core apex */}
              <line
                x1="300" y1="87"
                x2="300" y2="35"
                stroke="var(--accent)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
                opacity="0.7"
              />
              <circle cx="300" cy="33" r="3" fill="var(--accent)" />
            </svg>
          </div>

        </div>
      </div>
    </div>
  );
}
