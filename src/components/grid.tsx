import * as React from "react";

/**
 * Breakpoints (mobile-first, Tailwind defaults):
 *   base  <768px   — 4 cols,  16px gutter, 16px side margin
 *   md    ≥768px   — 8 cols,  24px gutter, 32px side margin
 *   lg    ≥1024px  — 12 cols, 24px gutter, 40px side margin
 *
 * The non-fluid Container's own width IS the span-12 content measure —
 * 1264px (max-w-desktop) — not 1344px reduced by padding. The 16/32/40px
 * gutter is expressed as `min(1264px, 100% - 2*gutter)`: below the cap
 * that resolves to `viewport - 2*gutter` (so it reads as a margin, not
 * padding eating into the box), and once the viewport is wide enough it
 * resolves to the flat 1264px cap, centered by mx-auto. Numerically
 * identical to the old max-w-desktop(1344) + px-10 combo — this is a
 * semantic fix, not a rendering change.
 *
 * `fluid` (media containers — reel, cards, the white intro card) caps at
 * max-w-desktop-media (1440px = the text container's own 1344px + 48px
 * each side), not unbounded — below that width the gutter is the normal
 * responsive px-4/md:px-8/lg:px-12, above it centering grows the gutter
 * past 48px instead of letting the box keep stretching with the viewport.
 * That's what keeps it never touching the edges without pinning it to a
 * fixed 48px at every width.
 */
const CONTENT_WIDTH = "max-w-[min(79rem,calc(100%-2rem))] md:max-w-[min(79rem,calc(100%-4rem))] lg:max-w-[min(79rem,calc(100%-5rem))]";

export const Container = React.forwardRef<
  HTMLDivElement,
  { children: React.ReactNode; className?: string; fluid?: boolean }
>(function Container({ children, className = "", fluid = false }, ref) {
  return (
    <div
      ref={ref}
      className={`mx-auto w-full ${fluid ? "px-4 md:px-8 max-w-desktop-media lg:px-12" : CONTENT_WIDTH} ${className}`}
    >
      {children}
    </div>
  );
});

export function Grid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-gutter lg:grid-cols-12 ${className}`}
    >
      {children}
    </div>
  );
}
