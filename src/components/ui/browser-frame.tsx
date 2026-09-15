"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Lock } from "lucide-react";

/** Margin between the browser canvas and the embedded page — the `p-4` below, in px. */
const CANVAS_INSET = 16;
// Matches folio's own mobile breakpoint (src/components/grid.tsx: base <768px).
const MOBILE_QUERY = "(max-width: 767px)";

/**
 * Browser-chrome frame around a live, interactive prototype (a real iframe,
 * not a screenshot). The iframe is its own document with its own viewport,
 * so it never inherits the host page's breakpoint on its own — this tracks
 * the folio page's own breakpoint (via matchMedia) and sets the iframe's
 * width accordingly, so the embedded prototype goes mobile exactly when the
 * folio page itself does. Height tracks the iframe's own content height
 * live, since revealing form steps (or reflowing to a new width) changes it.
 */
export function BrowserFrame({
  src,
  title,
  url,
  nativeWidth = 1200,
  mobileWidth = 390,
  className = "",
}: {
  src: string;
  title: string;
  url: string;
  nativeWidth?: number;
  /** iframe width used once the folio page itself is at its mobile breakpoint. */
  mobileWidth?: number;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [hostWidth, setHostWidth] = useState(0);
  const [contentHeight, setContentHeight] = useState(720);

  const frameWidth = isMobile ? mobileWidth : nativeWidth;
  // Always fills the host column's width so the embedded page reflows to
  // (and visibly fills) the narrower viewport instead of rendering at 1:1
  // size with dead space beside it.
  const scale = hostWidth > 0 ? hostWidth / frameWidth : 1;

  // Tracks the folio page's own breakpoint — not the iframe's, which is set
  // by us below and would otherwise never change on its own.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const ro = new ResizeObserver(([entry]) => {
      setHostWidth(entry.contentRect.width);
    });
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  const watchContent = useCallback(() => {
    const doc = frameRef.current?.contentDocument;
    if (!doc?.documentElement) return;

    const measure = () => {
      const h = Math.max(doc.documentElement.scrollHeight, doc.body?.scrollHeight ?? 0);
      if (h > 0) setContentHeight(h);
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(doc.documentElement);
    if (doc.body) ro.observe(doc.body);
  }, []);

  return (
    <div className={`w-full overflow-hidden rounded border border-zinc-300 ${className}`}>
      <div className="flex items-center gap-4 border-b border-zinc-300 bg-zinc-200 px-4 py-2.5">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-zinc-400" />
          <span className="h-3 w-3 rounded-full bg-zinc-400" />
          <span className="h-3 w-3 rounded-full bg-zinc-400" />
        </div>

        <div className="mx-auto flex w-full max-w-[420px] items-center justify-center gap-1.5 rounded-md bg-background px-3 py-1.5 text-[13px] leading-none text-muted">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{url}</span>
        </div>

        {/* Balances the traffic lights so the URL stays optically centred. */}
        <div className="h-3 w-[54px]" aria-hidden="true" />
      </div>

      <div
        ref={hostRef}
        className="relative w-full overflow-hidden bg-zinc-100 p-4"
        style={{ height: contentHeight * scale + CANVAS_INSET * 2 }}
      >
        <iframe
          ref={frameRef}
          src={src}
          title={title}
          onLoad={watchContent}
          scrolling="no"
          loading="lazy"
          className="absolute border-0"
          style={{
            top: CANVAS_INSET,
            left: CANVAS_INSET,
            width: frameWidth,
            height: contentHeight,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        />
      </div>
    </div>
  );
}
