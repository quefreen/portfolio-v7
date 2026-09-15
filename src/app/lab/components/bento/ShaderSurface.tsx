"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { GemSmoke, type PaperShaderElement } from "@paper-design/shaders-react";
import type { EngineParams, ShaderEngine } from "../../useShaderEngine";
import { useShaderEngine } from "../../useShaderEngine";
import { useGrainOverlay } from "../../useGrainOverlay";
import { GEM_SMOKE_TYPE } from "../../controls-config";

type ExternalStyle = "none" | "gemSmoke";

type GemSmokeProps = {
  colors: string[];
  colorBack: string;
  colorInner: string;
  innerDistortion: number;
  outerDistortion: number;
  outerGlow: number;
  innerGlow: number;
  offset: number;
  angle: number;
  size: number;
  shape: string;
  offsetX: number;
  offsetY: number;
};

const DEFAULT_GEM_SMOKE_PROPS: GemSmokeProps = {
  colors: [],
  colorBack: "#f0efea",
  colorInner: "#fafaf5",
  innerDistortion: 0.8,
  outerDistortion: 0.6,
  outerGlow: 0.55,
  innerGlow: 1,
  offset: 0,
  angle: 0,
  size: 0.8,
  shape: "diamond",
  offsetX: 0,
  offsetY: 0,
};

// Gem Smoke renders identically on every tile (no per-tile pan, unlike our
// own shader), so only one tile ever needs to actually pay for a real
// @paper-design instance — everyone else just repaints that one instance's
// own canvas into a cheap 2D canvas of their own. This is the hand-off
// point: whichever ShaderSurface is *not* `mirrorExternalStyle` publishes
// its live canvas here every frame it's active; every mirror reads it back.
// A plain module-level object, not React state/context — a consistent match
// for the ref-based, render-independent pattern the rest of this file (and
// Slider05/MatrixOrb's `maskSource`) already uses for the exact same "read
// this other canvas's pixels" problem.
const sharedExternalCanvas: { gemSmoke: HTMLCanvasElement | null } = {
  gemSmoke: null,
};

function sameColors(a: string[], b: string[]) {
  return a.length === b.length && a.every((c, i) => c === b[i]);
}

function sameGemSmokeProps(a: GemSmokeProps, b: GemSmokeProps) {
  return (
    a.colorBack === b.colorBack &&
    a.colorInner === b.colorInner &&
    a.innerDistortion === b.innerDistortion &&
    a.outerDistortion === b.outerDistortion &&
    a.outerGlow === b.outerGlow &&
    a.innerGlow === b.innerGlow &&
    a.offset === b.offset &&
    a.angle === b.angle &&
    a.size === b.size &&
    a.shape === b.shape &&
    a.offsetX === b.offsetX &&
    a.offsetY === b.offsetY &&
    sameColors(a.colors, b.colors)
  );
}

function readGemSmokeProps(p: EngineParams): GemSmokeProps {
  return {
    colors: p.colors,
    colorBack: p.gemColorBack,
    colorInner: p.gemColorInner,
    innerDistortion: p.gemInnerDistortion,
    outerDistortion: p.gemOuterDistortion,
    outerGlow: p.gemOuterGlow,
    innerGlow: p.gemInnerGlow,
    offset: p.gemOffset,
    angle: p.gemAngle,
    size: p.gemSize,
    shape: p.gemShape,
    // Hero's drag-to-pan writes the same panX/panY our own glsl shader reads,
    // so the grab gesture works for Gem Smoke too — clamped to the ±1 range
    // its own offsetX/offsetY uniforms expect (glsl's pan isn't bounded).
    offsetX: Math.max(-1, Math.min(1, p.panX)),
    offsetY: Math.max(-1, Math.min(1, p.panY)),
  };
}

/**
 * One WebGL surface for a bento tile. Every tile mounts its own GL context
 * but reads the same shared paramsRef, so all tiles render the same
 * material/colors/motion in sync — only their pan offset (baked into
 * `panOffset`) and pixel size differ, which is what makes six small windows
 * read as facets of one shared shader rather than six unrelated ones.
 *
 * Gem Smoke is the exception: it's a separate third-party component
 * (@paper-design/shaders-react), not a branch inside our own glsl.ts, so it
 * has no *per-tile* pan — every tile shows the exact same render when it's
 * the active style, rather than each getting its own offset window into the
 * material. It still tracks the shared panX/panY (via its own offsetX/
 * offsetY uniforms), so dragging the Hero panel pans it too — just as one
 * single window moving under every tile at once, not six independent ones.
 * Since it's the same pixels everywhere,
 * `mirrorExternalStyle` lets every tile but one skip mounting a real,
 * expensive instance and just copy the real one's canvas each frame
 * instead — see `sharedExternalCanvas` above.
 */
export function ShaderSurface({
  paramsRef,
  engineRef,
  grain = true,
  panOffset,
  className,
  canvasRef: externalCanvasRef,
  mirrorExternalStyle = false,
}: {
  paramsRef: React.RefObject<EngineParams>;
  engineRef?: React.RefObject<ShaderEngine | null>;
  grain?: boolean;
  panOffset?: { x: number; y: number };
  className?: string;
  /** Optional: exposes the underlying <canvas> element (e.g. to sample its
   * pixels elsewhere, like Slider05's or MatrixOrb's `maskSource`). */
  canvasRef?: React.RefObject<HTMLCanvasElement | null>;
  /** True for every tile except the one designated to actually render
   * Gem Smoke — see the type-level doc comment above. */
  mirrorExternalStyle?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mirrorCanvasRef = useRef<HTMLCanvasElement>(null);
  const noiseRef = useRef<HTMLDivElement>(null);
  const localEngineRef = useRef<ShaderEngine | null>(null);
  const gemSmokeElRef = useRef<PaperShaderElement | null>(null);

  // panOffset is a fixed constant per call site (each bento card passes its
  // own literal), so these never actually change after mount.
  const offsetX = panOffset?.x ?? 0;
  const offsetY = panOffset?.y ?? 0;

  // A ref-shaped object whose `current` getter proxies the shared paramsRef
  // with panX/panY nudged by this tile's offset. The getter body only runs
  // when something reads `.current` (every render-loop frame inside
  // useShaderEngine/useGrainOverlay's own effects), never during this
  // component's render, so it stays live without ever going stale between
  // React re-renders.
  const offsetParamsRef = useMemo<{ current: EngineParams }>(
    () => ({
      get current() {
        const base = paramsRef.current;
        return new Proxy(base, {
          get(target, prop: string) {
            if (prop === "panX") return target.panX + offsetX;
            if (prop === "panY") return target.panY + offsetY;
            return (target as unknown as Record<string, unknown>)[prop];
          },
        });
      },
    }),
    [paramsRef, offsetX, offsetY],
  );

  useShaderEngine(canvasRef, offsetParamsRef, engineRef ?? localEngineRef);
  useGrainOverlay(noiseRef, offsetParamsRef);

  // Gem Smoke is a normal controlled React component, not something driven
  // imperatively off paramsRef — so unlike everything else here, it needs
  // real state (only relevant for the non-mirror instance, which is the
  // only one that ever mounts it). Polled once per frame (like the engine's
  // own render loop) but only turned into a setState when something
  // actually changed, so dragging one of its sliders stays live without
  // re-rendering every tile every frame while some other, unrelated param
  // is being animated. Starts "none"/empty and corrects itself on the first
  // poll tick right after mount — reading paramsRef.current synchronously
  // here (during render, via a useState initializer) is exactly what
  // react-hooks/refs forbids, so the real value arrives one frame later
  // instead.
  const [externalStyle, setExternalStyle] = useState<ExternalStyle>("none");
  const [gemSmokeProps, setGemSmokeProps] = useState<GemSmokeProps>(DEFAULT_GEM_SMOKE_PROPS);

  useEffect(() => {
    let raf = 0;
    const poll = () => {
      const p = paramsRef.current;
      const active: ExternalStyle = p.type === GEM_SMOKE_TYPE ? "gemSmoke" : "none";
      setExternalStyle((prev) => (prev === active ? prev : active));

      let externalCanvas: HTMLCanvasElement | null = null;

      if (mirrorExternalStyle) {
        // Just copy whatever the real instance published — cheap 2D blit,
        // no GL context, no image processing, no animation loop of our own.
        const source = active === "gemSmoke" ? sharedExternalCanvas.gemSmoke : null;
        const dest = mirrorCanvasRef.current;
        if (source && dest && source.width > 0 && source.height > 0) {
          if (dest.width !== source.width) dest.width = source.width;
          if (dest.height !== source.height) dest.height = source.height;
          const ctx = dest.getContext("2d");
          ctx?.drawImage(source, 0, 0);
          externalCanvas = dest;
        }
      } else {
        if (active === "gemSmoke") {
          const next = readGemSmokeProps(p);
          setGemSmokeProps((prev) => (sameGemSmokeProps(prev, next) ? prev : next));
        }
        externalCanvas = active === "gemSmoke" ? (gemSmokeElRef.current?.paperShaderMount?.canvasElement ?? null) : null;
        if (active === "gemSmoke") sharedExternalCanvas.gemSmoke = externalCanvas;
      }

      // Consumers that sample this surface's pixels (Slider05/MatrixOrb's
      // `maskSource`) need whichever canvas is actually being drawn to —
      // our own <canvas> normally, the real Gem Smoke canvas for the
      // non-mirror instance, or this tile's own mirror canvas if it is one.
      // Without this, a mask source pointed at one of these tiles would
      // keep sampling our own canvas, frozen on whatever it last drew
      // before switching styles.
      if (externalCanvasRef) {
        externalCanvasRef.current = externalCanvas ?? canvasRef.current;
      }
      raf = requestAnimationFrame(poll);
    };
    raf = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(raf);
  }, [paramsRef, externalCanvasRef, mirrorExternalStyle]);

  const showOwnCanvas = externalStyle === "none";

  return (
    <div className={`bento-shader ${className ?? ""}`}>
      <canvas
        ref={(el) => {
          canvasRef.current = el;
          if (externalCanvasRef) externalCanvasRef.current = el;
        }}
        style={showOwnCanvas ? undefined : { visibility: "hidden" }}
      />
      {grain && showOwnCanvas && <div className="noise-overlay" ref={noiseRef} />}
      {mirrorExternalStyle ? (
        <canvas
          ref={mirrorCanvasRef}
          className="bento-heatmap"
          style={showOwnCanvas ? { visibility: "hidden" } : undefined}
        />
      ) : (
        <>
          {externalStyle === "gemSmoke" && (
            <GemSmoke
              ref={gemSmokeElRef}
              className="bento-heatmap"
              width="100%"
              height="100%"
              fit="cover"
              image="/dayse.svg"
              colors={gemSmokeProps.colors}
              colorBack={gemSmokeProps.colorBack}
              colorInner={gemSmokeProps.colorInner}
              innerDistortion={gemSmokeProps.innerDistortion}
              outerDistortion={gemSmokeProps.outerDistortion}
              outerGlow={gemSmokeProps.outerGlow}
              innerGlow={gemSmokeProps.innerGlow}
              offset={gemSmokeProps.offset}
              angle={gemSmokeProps.angle}
              size={gemSmokeProps.size}
              shape={gemSmokeProps.shape as "none" | "circle" | "daisy" | "diamond" | "metaballs"}
              offsetX={gemSmokeProps.offsetX}
              offsetY={gemSmokeProps.offsetY}
              speed={1}
              scale={1.8}
              maxPixelCount={800_000}
            />
          )}
        </>
      )}
    </div>
  );
}
