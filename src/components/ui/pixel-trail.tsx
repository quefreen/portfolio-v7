"use client";

/* eslint-disable react/no-unknown-property */
import * as React from "react";
import { Canvas, useThree, type CanvasProps } from "@react-three/fiber";
import { shaderMaterial, useTrailTexture } from "@react-three/drei";
import * as THREE from "three";

import "./pixel-trail.css";

function GooeyFilter({ id = "goo-filter", strength = 10 }: { id?: string; strength?: number }) {
  return (
    <svg className="goo-filter-container">
      <defs>
        <filter id={id}>
          <feGaussianBlur in="SourceGraphic" stdDeviation={strength} result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}

const DotMaterial = shaderMaterial(
  {
    resolution: new THREE.Vector2(),
    mouseTrail: null,
    gridSize: 100,
    pixelColor: new THREE.Color("#ffffff"),
  },
  `
    varying vec2 vUv;
    void main() {
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `,
  `
    uniform vec2 resolution;
    uniform sampler2D mouseTrail;
    uniform float gridSize;
    uniform vec3 pixelColor;

    vec2 coverUv(vec2 uv) {
      vec2 s = resolution.xy / max(resolution.x, resolution.y);
      vec2 newUv = (uv - 0.5) * s + 0.5;
      return clamp(newUv, 0.0, 1.0);
    }

    void main() {
      vec2 screenUv = gl_FragCoord.xy / resolution;
      vec2 uv = coverUv(screenUv);

      vec2 gridUvCenter = (floor(uv * gridSize) + 0.5) / gridSize;

      float trail = texture2D(mouseTrail, gridUvCenter).r;

      gl_FragColor = vec4(pixelColor, trail);
    }
  `,
);

const identityEase = (x: number) => x;

function Scene({
  gridSize,
  trailSize,
  maxAge,
  interpolate,
  easingFunction,
  pixelColor,
  pointerMode = "canvas",
}: {
  gridSize: number;
  trailSize: number;
  maxAge: number;
  interpolate: number;
  easingFunction: (x: number) => number;
  pixelColor: string;
  /** "canvas" (default) tracks pointer moves over the mesh itself — needs the
   * canvas to accept pointer events. "window" tracks the cursor anywhere on
   * the page via a global listener, so the canvas can stay pointer-events:none
   * and never blocks clicks on real content underneath it. */
  pointerMode?: "canvas" | "window";
}) {
  const size = useThree((s) => s.size);
  const viewport = useThree((s) => s.viewport);

  const dotMaterial = React.useMemo(() => new DotMaterial(), []);
  React.useEffect(() => () => dotMaterial.dispose(), [dotMaterial]);

  React.useEffect(() => {
    dotMaterial.uniforms.pixelColor.value.set(pixelColor);
  }, [dotMaterial, pixelColor]);

  const [trail, onMove] = useTrailTexture({
    size: 512,
    radius: trailSize,
    maxAge,
    interpolate: interpolate || 0.1,
    ease: easingFunction || identityEase,
  });

  React.useEffect(() => {
    if (!trail) return;
    trail.minFilter = THREE.NearestFilter;
    trail.magFilter = THREE.NearestFilter;
    trail.wrapS = THREE.ClampToEdgeWrapping;
    trail.wrapT = THREE.ClampToEdgeWrapping;
  }, [trail]);

  React.useEffect(() => {
    if (pointerMode !== "window") return;
    // High-poll-rate mice/trackpads fire pointermove far faster than the
    // screen repaints (up to ~1000Hz vs a 60-144Hz display) — the canvas
    // only ever shows the latest position per frame anyway, so coalesce
    // to one onMove per rAF instead of one per raw event.
    let pendingEvent: PointerEvent | null = null;
    let rafId = 0;
    const applyMove = (e: PointerEvent) => {
      const u = e.clientX / window.innerWidth;
      const v = 1 - e.clientY / window.innerHeight;
      // Match the "canvas" mode's implicit coordinate space: there, the mesh
      // is a square scaled to max(viewport.width, viewport.height), so a
      // raycast's uv already lands pre-corrected for aspect ratio (identical
      // to the fragment shader's own coverUv()). Feeding this handler a raw
      // screen fraction instead skips that correction, and the trail drifts
      // off the real cursor on any non-square viewport — worse the further a
      // drag runs along the compressed axis. Reproduce the same correction
      // here so painted and sampled coordinates share one space.
      const w = window.innerWidth;
      const h = window.innerHeight;
      const maxDim = Math.max(w, h);
      const sx = w / maxDim;
      const sy = h / maxDim;
      onMove({
        uv: { x: (u - 0.5) * sx + 0.5, y: (v - 0.5) * sy + 0.5 },
      });
    };
    const handleMove = (e: PointerEvent) => {
      pendingEvent = e;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (pendingEvent) applyMove(pendingEvent);
      });
    };
    window.addEventListener("pointermove", handleMove);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pointerMode, onMove]);

  const scale = Math.max(viewport.width, viewport.height) / 2;

  return (
    <mesh scale={[scale, scale, 1]} onPointerMove={pointerMode === "canvas" ? onMove : undefined}>
      <planeGeometry args={[2, 2]} />
      <primitive
        object={dotMaterial}
        attach="material"
        gridSize={gridSize}
        resolution={[size.width * viewport.dpr, size.height * viewport.dpr]}
        mouseTrail={trail}
      />
    </mesh>
  );
}

export type PixelTrailProps = {
  gridSize?: number;
  trailSize?: number;
  maxAge?: number;
  interpolate?: number;
  easingFunction?: (x: number) => number;
  canvasProps?: Partial<CanvasProps>;
  glProps?: Record<string, unknown>;
  gooeyFilter?: { id: string; strength: number };
  color?: string;
  className?: string;
  pointerMode?: "canvas" | "window";
};

export function PixelTrail({
  gridSize = 40,
  trailSize = 0.1,
  maxAge = 250,
  interpolate = 5,
  easingFunction = identityEase,
  canvasProps = {},
  glProps = {
    antialias: false,
    powerPreference: "high-performance",
    alpha: true,
  },
  gooeyFilter,
  color = "#ffffff",
  className = "",
  pointerMode = "canvas",
}: PixelTrailProps) {
  // react-three-fiber's own <Canvas> wrapper div hardcodes position:'relative'
  // and pointerEvents:'auto' as inline styles — a CSS class (like .pixel-canvas's
  // position:absolute) can never win against that (inline beats class). Any
  // caller that needs a different position/pointer-events (a fullscreen
  // pointer-events:none cursor overlay, say) has to pass it through `style`
  // here, since r3f spreads `...style` after its own defaults.
  const { style: canvasStyle, ...restCanvasProps } = canvasProps;
  const mergedStyle = {
    ...canvasStyle,
    ...(gooeyFilter ? { filter: `url(#${gooeyFilter.id})` } : null),
  };

  // Nothing painted here is visible while the tab is in the background —
  // r3f's render loop (and the GPU work behind it) would otherwise keep
  // running for as long as the tab stays open, unseen. Pausing on
  // visibilitychange changes nothing a viewer can perceive.
  const [tabVisible, setTabVisible] = React.useState(
    () => typeof document === "undefined" || !document.hidden,
  );
  React.useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  return (
    <>
      {gooeyFilter && <GooeyFilter id={gooeyFilter.id} strength={gooeyFilter.strength} />}
      <Canvas
        frameloop={tabVisible ? "always" : "never"}
        {...restCanvasProps}
        dpr={canvasProps.dpr ?? [1, 1.25]}
        gl={glProps}
        className={`pixel-canvas ${className}`}
        style={mergedStyle}
      >
        <Scene
          gridSize={gridSize}
          trailSize={trailSize}
          maxAge={maxAge}
          interpolate={interpolate}
          easingFunction={easingFunction}
          pixelColor={color}
          pointerMode={pointerMode}
        />
      </Canvas>
    </>
  );
}

export default PixelTrail;
