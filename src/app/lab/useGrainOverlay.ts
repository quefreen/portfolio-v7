"use client";

import { useEffect, useRef } from "react";
import type { EngineParams } from "./useShaderEngine";

let cachedNoiseUrl: string | null = null;

function getNoiseDataUrl(): string {
  if (cachedNoiseUrl) return cachedNoiseUrl;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  cachedNoiseUrl = c.toDataURL();
  return cachedNoiseUrl;
}

/** Film-grain overlay — matches the CSS-based noise-overlay used in gradlab's own "Export Code" output. */
export function useGrainOverlay(
  ref: React.RefObject<HTMLDivElement | null>,
  paramsRef: React.RefObject<EngineParams>,
) {
  const raf = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.backgroundImage = `url(${getNoiseDataUrl()})`;

    let lastOpacity = "";
    let lastBlend = "";
    function tick() {
      const p = paramsRef.current;
      if (el) {
        // Both only ever change from a sidebar control, not every frame —
        // skip the style write (and the layer repaint it can trigger) when
        // neither actually moved since last frame.
        const opacity = String((p.grain / 100) * 0.6);
        if (opacity !== lastOpacity) {
          el.style.opacity = opacity;
          lastOpacity = opacity;
        }
        if (p.grainBlend !== lastBlend) {
          el.style.mixBlendMode = p.grainBlend as never;
          lastBlend = p.grainBlend;
        }
      }
      raf.current = requestAnimationFrame(tick);
    }
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
