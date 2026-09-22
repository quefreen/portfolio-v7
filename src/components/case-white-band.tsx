"use client";

import * as React from "react";

/**
 * Full-bleed white background band, positioned behind the hero-cases
 * content. Its vertical extent isn't a fixed size — it's measured live
 * from two anchor elements elsewhere on the page: starts at `startRef`'s
 * top, ends at `endRef`'s bottom. Must live inside a `relative` ancestor
 * that also wraps `startRef`/`endRef`, so its `top` is relative to the
 * same origin as those measurements, AND must be the first child of
 * that ancestor — deliberately no z-index here: a negative one would
 * risk painting behind the ancestor's own opaque background instead of
 * just behind its sibling content, so "renders behind the images" comes
 * from plain DOM order (this first, the images after) instead.
 */
export function CaseWhiteBand({
  startRef,
  endRef,
  startOffset = 0,
  startOffsetRatio = 0,
}: {
  startRef: React.RefObject<HTMLElement | null>;
  endRef: React.RefObject<HTMLElement | null>;
  /** Pushes the band's start down by this many px past startRef's top (e.g. 24 for one sp-2 gap). */
  startOffset?: number;
  /** Pushes the band's start down by this fraction of startRef's own height (e.g. 0.5 for its vertical midpoint) — recomputed on every resize, so it tracks a responsive height instead of a fixed px value. */
  startOffsetRatio?: number;
}) {
  const bandRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    function measure() {
      const start = startRef.current;
      const end = endRef.current;
      const parent = band?.offsetParent as HTMLElement | null;
      if (!band || !start || !end || !parent) return;
      const parentTop = parent.getBoundingClientRect().top;
      const startRect = start.getBoundingClientRect();
      const startTop = startRect.top - parentTop + startOffset + startRect.height * startOffsetRatio;
      const endBottom = end.getBoundingClientRect().bottom - parentTop;
      band.style.top = `${startTop}px`;
      band.style.height = `${Math.max(0, endBottom - startTop)}px`;
    }

    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(document.body);
    if (startRef.current) resizeObserver.observe(startRef.current);
    if (endRef.current) resizeObserver.observe(endRef.current);
    window.addEventListener("resize", measure);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [startRef, endRef, startOffset, startOffsetRatio]);

  return (
    <div
      ref={bandRef}
      className="absolute left-1/2 w-screen -translate-x-1/2 bg-white"
      style={{ top: 0, height: 0 }}
    />
  );
}
