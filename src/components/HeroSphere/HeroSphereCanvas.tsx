"use client";

import { useEffect, useRef, useState } from "react";
import { FRAG_SRC, VERT_SRC } from "@/components/HeroSphere/shaders";
import { HeroSphereFallback } from "@/components/HeroSphere/HeroSphereFallback";

type RenderMode = "booting" | "webgl" | "fallback";

/**
 * Phase 0 WebGL candidate: one fullscreen triangle, one static frame.
 * No animation loop, no pointer interaction (Phase 1).
 * Falls back to the CSS/SVG sphere if a context cannot be created or is lost.
 * Decorative visual — labelled via role="img" for assistive tech.
 */
export function HeroSphereCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<RenderMode>("booting");

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let gl: WebGLRenderingContext | WebGL2RenderingContext | null =
      canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!gl) gl = canvas.getContext("webgl", { alpha: true, antialias: true });
    if (!gl) {
      setMode("fallback");
      return;
    }

    /* --- Program + fullscreen triangle -------------------------------- */
    const compile = (type: number, src: string, stage: string) => {
      const sh = gl!.createShader(type);
      if (!sh) {
        console.error(
          `HeroSphere ${stage} shader could not be created (context lost: ${gl!.isContextLost()}).`,
        );
        return sh;
      }
      gl!.shaderSource(sh, src);
      gl!.compileShader(sh);
      if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS)) {
        /* Diagnostics only — the link check below still routes failures to
           the CSS/SVG fallback exactly as before. */
        console.error(
          `HeroSphere ${stage} shader compile failed:`,
          gl!.getShaderInfoLog(sh) || "(no info log)",
          `contextLost=${gl!.isContextLost()}`,
        );
      }
      return sh;
    };

    const program = gl.createProgram();
    if (!program) {
      setMode("fallback");
      return;
    }
    const vert = compile(gl.VERTEX_SHADER, VERT_SRC, "vertex");
    const frag = compile(gl.FRAGMENT_SHADER, FRAG_SRC, "fragment");
    if (!vert || !frag) {
      gl.deleteProgram(program);
      setMode("fallback");
      return;
    }
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      setMode("fallback");
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    /* Big fullscreen triangle in clip space. */
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "uResolution");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    /* --- Draw one static frame at the container's current size --------- */
    function draw() {
      if (!container || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(container.clientWidth * dpr));
      const h = Math.max(1, Math.round(container.clientHeight * dpr));
      canvas!.width = w;
      canvas!.height = h;
      gl!.viewport(0, 0, w, h);
      gl!.useProgram(program!);
      gl!.uniform2f(uResolution!, w, h);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    draw();
    setMode("webgl");

    /* Redraw only on size change — not a loop. */
    const observer = new ResizeObserver(draw);
    observer.observe(container);

    const onContextLost = (event: Event) => {
      event.preventDefault();
      setMode("fallback");
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    /* --- Teardown ------------------------------------------------------ */
    return () => {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      /* Do NOT force context loss here: React StrictMode (dev) and Fast
         Refresh re-run this effect on the same canvas, and a context lost in
         cleanup cannot be reacquired — the remount would then fail with
         status=null / info=null. Genuine GPU context loss is still handled
         by the webglcontextlost listener above. */
      setMode("booting");
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square"
      data-render-mode={mode}
    >
      {mode !== "fallback" ? (
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Prototype simple-lit chrome sphere rendered with WebGL (decorative)"
          className={["absolute inset-0 h-full w-full", mode === "booting" && "opacity-0"].filter(Boolean).join(" ")}
        />
      ) : (
        <FallbackSwapped />
      )}
    </div>
  );
}

/**
 * The fallback mounts inside the same aspect-ratio box so the layout never
 * shifts when WebGL is unavailable or the context fails.
 */
function FallbackSwapped() {
  return <HeroSphereFallback />;
}
