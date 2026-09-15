"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/* ── the corridor ────────────────────────────────────────────────
 * Two rails of cards ride from far behind the screen toward the
 * viewer. Perspective alone does the work that looks like two
 * animations: as a card's z grows it gets bigger *and* its screen x
 * sweeps outward from the vanishing point, because the projection
 * scales position and size by the same factor.
 *
 * Three things shape it, and each one fixes a specific artefact:
 *
 * 1. Depth is authored as *apparent size*, geometrically — each card
 *    is a constant ratio bigger than the one behind it, all the way
 *    out. Spacing a straight z-range evenly instead makes the near
 *    cards tear apart from each other as the projection blows up.
 * 2. The rails open hard in the first stretch and then hold
 *    (`fan` > 1). That opening cancels the — still slow — growth back
 *    there, so the ribbon leaves the centre as a flat band, bends
 *    once, and only then runs out on the diagonal. Parallel rails
 *    project to a straight cone with no bend at all.
 * 3. Neither end of the loop is ever on screen. A card dies with its
 *    inner edge past 50cqw, clear of the container's edge. And it is
 *    born *across* the axis — `railBirth` is negative, so the newest
 *    card starts on the far side and sweeps back through the centre.
 *    That plugs the throat: the axis stays covered at every instant,
 *    and a newborn lands behind cards that already cover it, so it
 *    needs no fade in. Birthing on its own side instead leaves a hole
 *    at dead centre that blinks open once every cycle.
 *
 * Every length is in `cqw` — a percentage of the container's width —
 * so the whole corridor keeps its proportions at any size. The
 * defaults were fitted numerically against a reference recording's
 * card-height and edge-position profile, not eyeballed.
 * ─────────────────────────────────────────────────────────────── */

/**
 * Geometry of the corridor. Every length is `cqw`, a percentage of the
 * container's width, so the shape is resolution-independent.
 *
 * These interact: the ribbon only stays solid while consecutive cards
 * overlap, which needs `exitHeight / birthHeight` spread over enough
 * `cards`. Raising `exitHeight`, dropping `cards`, or pulling `railExit`
 * in all push toward a visible tear near the frame edge.
 */
export type CorridorPath = {
  /** Strength of the projection. Lower is a wider-angle, more dramatic rush. @default 30 */
  perspective?: number;
  /** Card width in world units. @default 18 */
  cardWidth?: number;
  /** Card height in world units. @default 25 */
  cardHeight?: number;
  /** Corner radius applied to each card. @default 0.4 */
  cardRadius?: number;
  /** On-screen card height at the waist, where a card is born. @default 2.6 */
  birthHeight?: number;
  /** On-screen card height as a card leaves the frame. @default 46 */
  exitHeight?: number;
  /**
   * Lateral offset at birth. Negative starts the card across the axis so the
   * centre never opens up — see note 3 above. @default -11
   */
  railBirth?: number;
  /** Lateral offset once the rails have finished opening. @default 44 */
  railExit?: number;
  /** How front-loaded the opening is. >1 opens early then holds. @default 3.3 */
  fan?: number;
  /** Y-rotation at birth, degrees. @default 6 */
  turnBirth?: number;
  /** Y-rotation at exit, degrees. @default 28 */
  turnExit?: number;
  /** Keyframe stops used to trace the curve. Raise only if motion looks faceted. @default 24 */
  stops?: number;
};

const PATH: Required<CorridorPath> = {
  perspective: 30,
  cardWidth: 18,
  cardHeight: 25,
  cardRadius: 0.4,
  birthHeight: 2.6,
  exitHeight: 46,
  railBirth: -11,
  railExit: 44,
  fan: 3.3,
  turnBirth: 6,
  turnExit: 28,
  stops: 24,
};

/**
 * Sample the path once so the CSS keyframes trace the real curve.
 *
 * `axis`/`axisExit` are the vertical placement (% of the container's
 * height) at birth vs. at exit. They live outside `p` because the static
 * `top`/`perspectiveOrigin` placement (set once, in the caller) has to stay
 * pinned to `axis` — only the *animated* Y offset here is allowed to rise
 * toward `axisExit`, so the birth/mid-corridor cards never move and only
 * the card nearing the front does.
 */
function keyframes(
  dir: 1 | -1,
  name: string,
  p: Required<CorridorPath>,
  axis: number,
  axisExit: number,
) {
  const steps: string[] = [];
  for (let s = 0; s <= p.stops; s++) {
    const u = s / p.stops;
    // Geometric in apparent size, so consecutive cards keep a constant size
    // ratio and the ribbon stays solid at both ends.
    const scale =
      (p.birthHeight / p.cardHeight) *
      Math.pow(p.exitHeight / p.birthHeight, u);
    const z = p.perspective * (1 - 1 / scale);
    const rail =
      p.railExit - (p.railExit - p.railBirth) * Math.pow(1 - u, p.fan);
    const turn = p.turnBirth + (p.turnExit - p.turnBirth) * u;
    // Same "opens early, then holds" shape as `rail`, applied to height
    // instead of width — 0 at birth (matches the static `top: axis%`
    // anchor exactly, so nothing moves there) and ramps to `axisExit` as
    // the card comes to the front.
    const y =
      axisExit - (axisExit - axis) * Math.pow(1 - u, p.fan) - axis;
    // Without this, overlapping cards inside the shared preserve-3d context
    // can fall back to DOM order for hit-testing instead of true depth —
    // only the last-painted card ends up clickable. z-index is discretely
    // animatable, so it snaps to the right layer at each stop and keeps
    // pointer events matching whatever is actually drawn on top.
    const zIndex = Math.round((z + 1000) * 100);
    steps.push(
      `${(u * 100).toFixed(2)}%{transform:translate3d(${(dir * rail).toFixed(
        2,
      )}cqw,${y.toFixed(2)}cqh,${z.toFixed(2)}cqw) rotateY(${(
        -dir * turn
      ).toFixed(2)}deg);z-index:${zIndex}}`,
    );
  }
  return `@keyframes ${name}{${steps.join("")}}`;
}

export type StreamImage = {
  src: string;
  alt?: string;
  /** Where the card links to. Cards without one just aren't focusable. */
  href?: string;
  /** e.g. "_blank" for an external link. Adds rel="noopener noreferrer" automatically. */
  target?: string;
};

export type ImageStreamHeroProps = {
  /**
   * Images cycled onto the right rail. Also used for the left rail unless
   * `imagesLeft` is given. Fewer than `cards` simply repeat.
   */
  images: StreamImage[];
  /** Images for the left rail. Defaults to `images` — same stream mirrored. */
  imagesLeft?: StreamImage[];
  /**
   * Cards on each rail at once. More cards means a denser corridor, not a
   * faster one — spacing is derived from this and `speed`. Drop it far below
   * the default and consecutive cards grow too fast to stay overlapped near
   * the exit, which tears a gap in the ribbon.
   * @default 9
   */
  cards?: number;
  /**
   * Seconds for one card to travel the whole corridor.
   * @default 18
   */
  speed?: number;
  /**
   * Vertical placement of the corridor's axis, as a percentage of height —
   * where every card is born and where the perspective itself is centred.
   * Cards mid-corridor stay pinned here; only `axisExit` moves.
   * @default 55
   */
  axis?: number;
  /**
   * Vertical placement, as a percentage of height, the card rises to as it
   * comes to the front. Defaults to `axis` (no rise). Only the card nearing
   * exit moves toward this — birth/mid-corridor cards are unaffected.
   */
  axisExit?: number;
  /** Override any part of the corridor geometry. Merged over the defaults. */
  path?: CorridorPath;
  /**
   * "both" mirrors two rails (right rail sweeps left→right, left rail
   * right→left) born crossing near the centre. "single" renders only the
   * right rail — one stream, one direction, no mirrored counterpart.
   * @default "both"
   */
  rails?: "both" | "single";
  /** Content rendered above the corridor. */
  children?: React.ReactNode;
  className?: string;
};

export function ImageStreamHero({
  images,
  imagesLeft = images,
  cards = 9,
  speed = 18,
  axis = 55,
  axisExit = axis,
  path,
  rails = "both",
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & ImageStreamHeroProps) {
  const id = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const root = `ish-root-${id}`;
  const right = `ish-r-${id}`;
  const left = `ish-l-${id}`;
  const card = `ish-c-${id}`;
  const hover = `ish-h-${id}`;

  const p = React.useMemo(() => ({ ...PATH, ...path }), [path]);

  const css = React.useMemo(
    () =>
      `${keyframes(1, right, p, axis, axisExit)}${rails === "both" ? keyframes(-1, left, p, axis, axisExit) : ""}` +
      // Pausing rather than disabling keeps the corridor whole: every card is
      // already dropped mid-flight by its negative delay, so it freezes as a
      // finished still instead of collapsing onto the axis.
      `@media(prefers-reduced-motion:reduce){.${card}{animation-play-state:paused}}` +
      // Driven by JS (see handlePointerMove below), not native :hover.
      // Cards deep in the corridor are heavily perspective-shrunk and
      // rotateY'd, so their true hit-tested quad is a sliver far smaller
      // than what's visually legible — native :hover only ever landed
      // reliably on the big, near-axis-aligned cards at the rail's outer
      // edge. Hit-testing against each card's bounding box instead (more
      // forgiving than the exact rotated quad) makes every card, not just
      // the edge ones, actually hoverable.
      `.${root}[data-hovering="true"] .${card}{animation-play-state:paused}` +
      `.${card}.${hover} img{filter:brightness(1.08)}`,
    [root, right, left, card, hover, p, axis, axisExit, rails],
  );

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const hoveredRef = React.useRef<HTMLElement | null>(null);
  const rafRef = React.useRef<number | null>(null);

  const updateHover = React.useCallback(
    (clientX: number, clientY: number) => {
      const rootEl = rootRef.current;
      if (!rootEl) return;
      const cardEls = rootEl.getElementsByClassName(card);
      let best: HTMLElement | null = null;
      let bestZ = -Infinity;
      for (let i = 0; i < cardEls.length; i++) {
        const el = cardEls[i] as HTMLElement;
        const r = el.getBoundingClientRect();
        if (
          clientX >= r.left &&
          clientX <= r.right &&
          clientY >= r.top &&
          clientY <= r.bottom
        ) {
          const z = parseInt(getComputedStyle(el).zIndex, 10) || 0;
          if (z > bestZ) {
            bestZ = z;
            best = el;
          }
        }
      }
      if (best !== hoveredRef.current) {
        hoveredRef.current?.classList.remove(hover);
        best?.classList.add(hover);
        hoveredRef.current = best;
      }
      rootEl.dataset.hovering = best ? "true" : "false";
    },
    [card, hover],
  );

  const clearHover = React.useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    hoveredRef.current?.classList.remove(hover);
    hoveredRef.current = null;
    if (rootRef.current) rootRef.current.dataset.hovering = "false";
  }, [hover]);

  const handlePointerMove = React.useCallback(
    (e: React.PointerEvent) => {
      const { clientX, clientY } = e;
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() =>
        updateHover(clientX, clientY),
      );
    },
    [updateHover],
  );

  React.useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={cn(root, "relative overflow-hidden", className)}
      {...props}
      // "size" (not just "inline-size") so cqh is available — the rise
      // toward axisExit is expressed in cqh, cqw would tie it to width.
      style={{ containerType: "size", ...props.style }}
      onPointerMove={handlePointerMove}
      onPointerLeave={clearHover}
    >
      <style>{css}</style>

      <div
        className="absolute inset-0"
        style={{
          perspective: `${p.perspective}cqw`,
          perspectiveOrigin: `50% ${axis}%`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d" }}
        >
          {(
            rails === "both"
              ? [
                  { name: right, imgs: images },
                  { name: left, imgs: imagesLeft },
                ]
              : [{ name: right, imgs: images }]
          ).map(({ name, imgs }) =>
            Array.from({ length: cards }, (_, i) => {
              const img = imgs[i % Math.max(imgs.length, 1)];
              return (
                <a
                  key={`${name}-${i}`}
                  href={img?.href ?? "#"}
                  target={img?.target}
                  rel={img?.target ? "noopener noreferrer" : undefined}
                  className={cn(
                    card,
                    "absolute overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-foreground",
                  )}
                  style={{
                    left: "50%",
                    top: `${axis}%`,
                    width: `${p.cardWidth}cqw`,
                    height: `${p.cardHeight}cqw`,
                    marginLeft: `${-p.cardWidth / 2}cqw`,
                    // No marginTop — the static box's top edge sits exactly
                    // at `top: axis%`. Combined with transformOrigin below,
                    // the perspective scale grows from that top edge, so a
                    // card extends downward as it enlarges instead of
                    // growing equally both ways off its centre.
                    transformOrigin: "50% 0%",
                    borderRadius: `${p.cardRadius}cqw`,
                    // Longhand, and animation-play-state left unset on
                    // purpose — the `animation` shorthand would set it to
                    // "running" inline, which no stylesheet rule (the
                    // hover-pause below included) can ever outrank.
                    animationName: name,
                    animationDuration: `${speed}s`,
                    animationTimingFunction: "linear",
                    animationIterationCount: "infinite",
                    // Negative delay drops each card mid-flight, so the
                    // corridor is already full on the first frame.
                    animationDelay: `${-(i * speed) / cards}s`,
                    backfaceVisibility: "hidden",
                  }}
                >
                  {img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={img.src}
                      alt={img.alt ?? ""}
                      // Not "lazy" — this card is positioned via a CSS
                      // `animation` (transform), often already mid-flight
                      // at mount (negative animation-delay). Lazy-loading's
                      // visibility heuristic doesn't track that reliably,
                      // so the fetch sometimes starts only after the card
                      // has already animated past, leaving it blank/black
                      // for that cycle. These are small local files —
                      // eager loading them all up front is cheap and
                      // removes the race entirely.
                      loading="eager"
                      decoding="async"
                      className="h-full w-full select-none object-cover transition-[filter] duration-150"
                      draggable={false}
                    />
                  ) : null}
                </a>
              );
            }),
          )}
        </div>
      </div>

      {children}
    </div>
  );
}

export default ImageStreamHero;
