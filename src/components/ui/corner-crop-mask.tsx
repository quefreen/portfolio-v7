"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LT_PATH, RB_PATH } from "./corner-masks";

/**
 * Same corner-scoop geometry as `CornerMasks`, but as a real alpha mask
 * instead of a color-matched paint-over: the corner is genuinely cut away
 * (transparent), so whatever sits behind the masked element — including a
 * background that changes on hover — shows through correctly instead of
 * needing a hardcoded `fill` to match a static background.
 *
 * SVG `<mask>` content in `userSpaceOnUse` doesn't reliably resolve
 * percentage coordinates against the masked HTML element (tested: it
 * doesn't), so this measures the box with a `ResizeObserver` and bakes the
 * corner positions in as literal pixels instead.
 */
export function CornerCroppedBox({
  size = 18,
  className = "",
  style,
  children,
}: {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  const id = `corner-crop-${useId().replace(/:/g, "")}`;
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setBox({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = size / 150;
  const mirror = "translate(150,0) scale(-1,1)";
  const { w, h } = box;
  const measured = w > 0 && h > 0;

  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, mask: measured ? `url(#${id})` : undefined, WebkitMask: measured ? `url(#${id})` : undefined }}
    >
      {measured && (
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs>
            <mask id={id} maskContentUnits="userSpaceOnUse">
              <rect x="0" y="0" width={w} height={h} fill="white" />

              {/* top-left */}
              <g transform={`scale(${scale})`}>
                <path d={LT_PATH} fill="black" />
              </g>

              {/* top-right — mirrored LT */}
              <g transform={`translate(${w - size},0) scale(${scale}) ${mirror}`}>
                <path d={LT_PATH} fill="black" />
              </g>

              {/* bottom-right */}
              <g transform={`translate(${w - size},${h - size}) scale(${scale})`}>
                <path d={RB_PATH} fill="black" />
              </g>

              {/* bottom-left — mirrored RB */}
              <g transform={`translate(0,${h - size}) scale(${scale}) ${mirror}`}>
                <path d={RB_PATH} fill="black" />
              </g>
            </mask>
          </defs>
        </svg>
      )}
      {children}
    </div>
  );
}
