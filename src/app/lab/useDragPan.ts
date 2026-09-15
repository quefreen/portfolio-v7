"use client";

import { useEffect, useRef, useState } from "react";
import type { EngineParams } from "./useShaderEngine";

/** Pointer-drag panning for a shader surface, reporting a live HUD readout. */
export function useDragPan(
  paramsRef: React.RefObject<EngineParams>,
  onPanChange: (x: number, y: number) => void,
) {
  const elRef = useRef<HTMLDivElement>(null);
  const [hud, setHud] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startPanX = 0;
    let startPanY = 0;
    let hudTimeout: ReturnType<typeof setTimeout>;

    function onDown(e: PointerEvent) {
      // Ignore presses that start on interactive chrome floating over the
      // panel (e.g. the randomize/export buttons) — react's synthetic event
      // system delegates listeners to the root and fires after this native
      // listener already ran, so calling stopPropagation() from a React
      // handler on that chrome is too late to reach here; check the target
      // directly instead.
      if ((e.target as HTMLElement).closest(".bento-hero-actions")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      const p = paramsRef.current;
      startPanX = p.panX;
      startPanY = p.panY;
      el!.setPointerCapture(e.pointerId);
    }
    function onMove(e: PointerEvent) {
      if (!dragging || !el) return;
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - startX) / rect.height;
      const dy = (e.clientY - startY) / rect.height;
      const p = paramsRef.current;
      const zoomFactor = p.zoom * 0.028 + 0.2;
      const nx = startPanX - dx / zoomFactor;
      const ny = startPanY + dy / zoomFactor;
      onPanChange(nx, ny);
      setHud({ x: nx, y: ny });
      clearTimeout(hudTimeout);
      hudTimeout = setTimeout(() => setHud(null), 1200);
    }
    function onUp(e: PointerEvent) {
      dragging = false;
      el?.releasePointerCapture(e.pointerId);
    }
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      clearTimeout(hudTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { elRef, hud };
}
