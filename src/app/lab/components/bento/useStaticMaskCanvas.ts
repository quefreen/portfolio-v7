"use client";

import { useEffect, useRef } from "react";

/**
 * One-time draw of a static image onto an offscreen canvas, shaped like the
 * live canvas ref a real bento card would hand to MatrixOrb/Slider05 as
 * `maskSource` — those components only ever sample pixels from it, so a
 * canvas drawn once from a still image is a drop-in replacement for the
 * live WebGL feed, at zero ongoing render cost.
 */
export function useStaticMaskCanvas(src: string) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvasRef.current = canvas;
    const img = new Image();
    img.onload = () => {
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      canvas.getContext("2d")?.drawImage(img, 0, 0);
    };
    img.src = src;
    return () => {
      canvasRef.current = null;
    };
  }, [src]);

  return canvasRef;
}
