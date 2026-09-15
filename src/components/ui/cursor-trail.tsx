"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

// Dynamic + gated below lg (see isDesktop) — the trail was already
// `hidden lg:block` in CSS, but a static import still shipped
// @react-three/fiber + three + drei (a genuinely heavy stack) in every
// page's JS bundle regardless of viewport, and still mounted/ran the
// WebGL canvas on mobile where it's invisible. A dynamic import only
// fetches that chunk when this component actually renders it — which,
// combined with the isDesktop check below, is never on mobile.
const PixelTrail = dynamic(() => import("./pixel-trail"), { ssr: false });

// Any element the trail should hide over — nav (GooeyNav renders real
// <a>/<button>), the "see more" pill, footer links, anything clickable.
// Event delegation on `document` means new buttons anywhere (menu, page,
// footer) are covered automatically, no per-component wiring needed.
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, select, textarea';

const isInteractive = (target: EventTarget | null) =>
  target instanceof Element && !!target.closest(INTERACTIVE_SELECTOR);

/**
 * Site-wide custom cursor: a pixel trail following the real mouse
 * anywhere on the page. Must stay pointer-events:none and truly fixed
 * so it never blocks a click — passed straight into <Canvas style>,
 * since r3f's own wrapper div hardcodes position:relative/pointerEvents:auto
 * as inline styles that a CSS class can't override (see pixel-trail.tsx).
 * Movement is read from a window-level pointermove listener instead of
 * the canvas's own raycast (pointerMode="window"), which is what lets
 * pointer-events stay off in the first place.
 */
export function CursorTrail() {
  const pathname = usePathname();
  const [suppressed, setSuppressed] = useState(false);

  // Same real matchMedia gate as CollageFocus (collage-focus.tsx) — this
  // is what actually stops the dynamic import from firing on mobile,
  // where the CSS-only `hidden lg:block` below never did.
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onOver = (e: PointerEvent) => {
      if (isInteractive(e.target)) setSuppressed(true);
    };
    const onOut = (e: PointerEvent) => {
      // Only un-suppress once the pointer has actually left for something
      // non-interactive — moving between a link and a nested <span> inside
      // it fires pointerout too, and shouldn't flicker the trail back on.
      if (!isInteractive(e.relatedTarget)) setSuppressed(false);
    };
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  // /lab is its own tool UI, not the rest of the portfolio's design
  // language — no custom cursor there.
  if (pathname?.startsWith("/lab")) return null;

  // Below lg the trail was always CSS-hidden anyway (never visible) — this
  // is the actual gate that keeps the dynamic import from ever firing on
  // a phone/tablet.
  if (!isDesktop) return null;

  return (
    <div
      className="hidden lg:block"
      style={{ opacity: suppressed ? 0 : 1, transition: "opacity 150ms ease-out" }}
    >
      <PixelTrail
        pointerMode="window"
        gridSize={71}
        trailSize={0.08}
        maxAge={250}
        interpolate={2.4}
        color="#F97316"
        gooeyFilter={{ id: "cursor-trail-goo", strength: 2 }}
        canvasProps={{
          style: {
            position: "fixed",
            inset: 0,
            width: "100vw",
            height: "100vh",
            pointerEvents: "none",
            zIndex: 9999,
          },
        }}
      />
    </div>
  );
}
