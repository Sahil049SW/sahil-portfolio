import { notFound } from "next/navigation";
import { HeroSphereCanvas } from "@/components/HeroSphere/HeroSphereCanvas";
import { HeroSphereFallback } from "@/components/HeroSphere/HeroSphereFallback";

/**
 * Hero Lab — Phase 0 prototype route, dev-only.
 *
 * SAFETY: `notFound()` under a non-development NODE_ENV prevents prerendered
 * output in production builds. The guard runs inside the component because
 * calling it at module scope crashes `next build` during page-configuration
 * collection (NEXT_HTTP_ERROR_FALLBACK;404). The static export
 * (`output: "export"`) is verified by `next build` + `out/` inspection.
 * No navigation links point here; there is no footer/header entry.
 */

export default function HeroLabPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <div className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Hero Lab
          </h1>
          <span className="border border-accent px-2 py-0.5 text-[10px] uppercase tracking-wide text-accent">
            Prototype · dev-only
          </span>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted">
          Phase 0.4 comparison: polished-chrome WebGL sphere (left) beside the
          SVG fallback that serves reduced-motion and no-WebGL users (right).
          Both use a matched ~90% optical diameter and softened softbox edges;
          static frame only — no pointer interaction or animation loop yet.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <figure className="border border-border bg-surface p-5">
            <div className="mx-auto aspect-square max-w-[420px]">
              <HeroSphereCanvas />
            </div>
            <figcaption className="mt-4 text-center text-xs text-fg-muted">
              Candidate — WebGL polished-chrome sphere (raw, no dependencies)
            </figcaption>
          </figure>
          <figure className="border border-border bg-surface p-5">
            <div className="mx-auto aspect-square max-w-[420px]">
              <HeroSphereFallback />
            </div>
            <figcaption className="mt-4 text-center text-xs text-fg-muted">
              Fallback — SVG chrome sphere (shared reflection geometry, no WebGL)
            </figcaption>
          </figure>
        </div>

        <p className="mt-8 text-xs leading-relaxed text-fg-muted">
          Prototype route. Both visuals are decorative renderings for review; the
          production homepage hero is untouched. This page ships nowhere until
          production exclusion is verified by a production build inspection.
        </p>
      </div>
    </div>
  );
}
