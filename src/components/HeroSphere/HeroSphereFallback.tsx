/**
 * CSS/SVG chrome sphere — the accessibility and no-WebGL face of the hero
 * prototype. Phase 0.2: one inline SVG built on a single reflection
 * geometry — a curved horizon arc, a mirrored floor fan below it, and
 * three studio panels whose base edges sit on that same arc. Shared
 * coordinates keep the composition coherent (no floating capsule shapes).
 * The negative-origin viewBox scales the whole disc to ~90% of the card,
 * matching the WebGL lens, while keeping it centred in the 200-unit artwork.
 * Self-contained: no assets, no JS, no global CSS changes. Static.
 */

export function HeroSphereFallback() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center"
      role="img"
      aria-label="Chrome sphere prototype rendered as SVG (decorative fallback)"
    >
      <svg
        viewBox="-9 -9 218 218"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          {/* Deep graphite base with a hint of reflected room light */}
          <radialGradient id="chrome-base" cx="40%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#171b22" />
            <stop offset="52%" stopColor="#0b0e13" />
            <stop offset="100%" stopColor="#040508" />
          </radialGradient>

          {/* Dominant upper-left panel: silver-white, crisp core */}
          <linearGradient id="chrome-key" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="38%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="58%" stopColor="rgba(255,255,255,0.92)" />
            <stop offset="82%" stopColor="rgba(255,255,255,0.42)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          {/* Secondary right-side panel, dimmer */}
          <linearGradient id="chrome-fill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(232,236,244,0)" />
            <stop offset="45%" stopColor="rgba(232,236,244,0.42)" />
            <stop offset="100%" stopColor="rgba(232,236,244,0)" />
          </linearGradient>

          {/* Thin electric-blue strip near the horizon */}
          <linearGradient id="chrome-blue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(90,150,255,0)" />
            <stop offset="50%" stopColor="rgba(90,150,255,0.55)" />
            <stop offset="100%" stopColor="rgba(90,150,255,0)" />
          </linearGradient>

          {/* Mirrored floor: faint cool sheen near the horizon, black below */}
          <linearGradient id="chrome-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(120,140,175,0.16)" />
            <stop offset="45%" stopColor="rgba(30,38,52,0.10)" />
            <stop offset="100%" stopColor="rgba(3,4,6,0)" />
          </linearGradient>

          {/* Horizon seam: narrow bright band that fades at its ends */}
          <linearGradient id="chrome-horizon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="30%" stopColor="rgba(230,236,245,0.55)" />
            <stop offset="55%" stopColor="rgba(236,241,248,0.75)" />
            <stop offset="85%" stopColor="rgba(200,214,235,0.30)" />
            <stop offset="100%" stopColor="rgba(140,175,235,0)" />
          </linearGradient>

          {/* Upper-left rim: fades into the silhouette at both ends */}
          <linearGradient id="chrome-rim" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="32%" stopColor="rgba(255,255,255,0.16)" />
            <stop offset="55%" stopColor="rgba(255,255,255,0.30)" />
            <stop offset="78%" stopColor="rgba(255,255,255,0.18)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>

          <filter id="chrome-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.8" />
          </filter>

          <clipPath id="chrome-disc">
            <circle cx="100" cy="100" r="98" />
          </clipPath>
        </defs>

        <circle cx="100" cy="100" r="98" fill="url(#chrome-base)" />

        <g clipPath="url(#chrome-disc)">
          {/* Mirrored floor fan below the horizon */}
          <path
            d="M 6,106 Q 100,132 194,104 L 194,200 L 6,200 Z"
            fill="url(#chrome-floor)"
          />

          {/* Studio panels — base edges follow the horizon arc, tops fan out
              (wall panels seen in reflection) */}
          <g filter="url(#chrome-soft)">
            <path
              d="M 34,66 Q 60,51 88,44 Q 99,63 106,86 Q 76,99 46,108 Q 37,88 34,66 Z"
              fill="url(#chrome-key)"
            />
            <path
              d="M 144,104 Q 159,96 174,94 Q 178,104 180,116 Q 166,121 150,124 Q 146,114 144,104 Z"
              fill="url(#chrome-fill)"
            />
            <path
              d="M 118,121 Q 143,115 168,111 Q 169,114 169,117 Q 144,123 119,127 Q 118,124 118,121 Z"
              fill="url(#chrome-blue)"
            />
          </g>

          {/* Narrow curved horizon seam — brighter than both neighbours */}
          <path
            d="M 6,106 Q 100,130 194,104"
            fill="none"
            stroke="url(#chrome-horizon)"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          {/* Blue-tinted horizon segment, lower right */}
          <path
            d="M 118,120 Q 150,118 180,110"
            fill="none"
            stroke="rgba(120,170,255,0.50)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Rim highlights riding the silhouette */}
          <path
            d="M 7.9,66.5 A 98,98 0 0 1 91.5,2.4"
            fill="none"
            stroke="url(#chrome-rim)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M 192.1,133.5 A 98,98 0 0 1 133.5,192.1"
            fill="none"
            stroke="rgba(110,160,255,0.30)"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </g>

        {/* Contact shadow darkening at the lower silhouette */}
        <path
          d="M 24,148 A 98,98 0 0 0 176,148 Q 100,176 24,148 Z"
          fill="rgba(0,0,0,0.35)"
          clipPath="url(#chrome-disc)"
        />
      </svg>
    </div>
  );
}
