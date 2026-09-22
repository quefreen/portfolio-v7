"use client";

import * as React from "react";

import Floating, { FloatingElement } from "./parallax-floating";
import { BadgeAvatarStatic } from "@/app/lab/components/bento/BadgeAvatarStatic";
// Only for .bento-item/.bento-weather/.bento-orb-* — the one tile below
// (BADGE_TILE_INDEX) that's a Lab bento card instead of a plain photo.
import "@/app/lab/shaders.css";

// Which of the 5 scattered tiles is the AI Lab's "thinking" bento card
// (BadgeAvatar/MatrixOrb) instead of a plain photo — the 4th tile, same
// slot that would otherwise show images[3] (experiment-04.jpg).
const BADGE_TILE_INDEX = 3;
const BADGE_TILE_IMAGE = "/shaders/shader-quefreen-12.jpg";

// 1st tile (CARDS[0]) is a looping video instead of a photo — replaces
// experiment-01.jpg. `loop`/`muted`/`playsInline`/`autoPlay` are the usual
// autoplay-without-user-gesture combo; playbackRate has no JSX attribute,
// so it's set imperatively on mount via the video element's own ref.
const VIDEO_TILE_INDEX = 0;
const VIDEO_SRC = "/shaders.mp4";
const VIDEO_SPEED = 0.5;

// 2nd tile from the left (CARDS[1]) shows this specific shot instead of
// cycling through `images` like the rest. The source file has baked-in
// white letterboxing top/bottom (a raw screenshot, not a full-bleed crop)
// — object-cover can't strip that, it only crops to the *box's* aspect
// ratio, not to the image's actual (non-white) content — so the asset
// itself was pre-cropped to its real content bbox (0,328,3200,1664 of the
// original 3530x2000, found via per-row/col white-pixel fraction, not a
// flat diff threshold — the transition is a sharp edge, not a gradient)
// and saved as experiments2-crop.jpg, ratio 2.3952:1.
const SECOND_TILE_INDEX = 1;
const SECOND_TILE_IMAGE = { src: "/experiments2-crop.jpg", alt: "AI experiment" };

// The remaining tile that was still cycling through `images`. experiments.jpg
// has no baked-in white border (checked: full bbox == content bbox), so
// it's used as-is, no crop needed.
const THIRD_TILE_INDEX = 2;
const THIRD_TILE_IMAGE = { src: "/experiments.jpg", alt: "AI experiment" };

/*
 * Scattered photo pile, cursor-parallax: cards rest at their authored
 * (fixed) position/rotation/size — that layout never changes — and each
 * one gets a subtle mouse-driven drift on top of it. No frame/clip around
 * them (no overflow-hidden on the stage) — the images are free to drift
 * past their own box edges, same as they were already free to run past the
 * site's own container.
 *
 * Positions are authored in a fixed design width (DESIGN_WIDTH), then
 * scaled to real px in JS (below) instead of via a CSS `transform: scale`
 * wrapper — Floating's own mouse-driven translate3d is computed from real
 * (post-scale) pointer coordinates, so nesting it inside a CSS-scaled
 * ancestor would shrink that already-real offset a second time, leaving
 * only a sliver of the intended drift. Pre-scaling the numbers instead of
 * the DOM keeps every card's proportions/layout exact regardless of
 * viewport.
 */

const DESIGN_WIDTH = 3300;
// Bumped from 1920 — CARDS[1] (the experiments2-crop.jpg tile) sits lower,
// so the stage's own height/aspect has to grow to still fit it.
const STAGE_HEIGHT = 2020;

type CardLayout = { x: number; y: number; rot: number; w: number; h: number; depth: number };

const CARDS: CardLayout[] = [
  // Square, for the shaders.mp4 tile — +25% (was 828x828), y pulled up so
  // it still reads as sitting above the horizontal card (CARDS[1]) below
  // it rather than deep-overlapping into it now that it's bigger.
  // x pulled in from 0 — at rot:-4 a 1036px square's rotated bounding box
  // overhangs its own left edge by ~35px more on top of that, so x:0 was
  // bleeding well past the stage's left edge, not just touching it.
  { x: 140, y: 100, rot: -4, w: 1036, h: 1036, depth: 0.3 },
  // y +50% (was y:600) for a lower focal point; w:h matches
  // experiments2-crop.jpg's real content ratio (3200x1336, 2.3952:1) so
  // object-cover fills the box exactly — no crop, no letterboxed white.
  { x: 546, y: 900, rot: 3, w: 2456, h: 1024, depth: 0.5 },
  // Top-aligned; height +25% (was 684). Image inside also has its own
  // +10% zoom (style={{transform:"scale(1.1)"}} below) — unrelated, box
  // size and image zoom are independent knobs. y pulled down from 0 (which
  // touched the stage's top edge), then raised again — but not all the way
  // back to 0, so it keeps a small margin instead of bleeding past the edge.
  { x: 1204, y: 30, rot: -3, w: 936, h: 856, depth: 0.4 },
  // x pulled in — at w:900 the old x:2340 left only 60px of the 3300-wide
  // stage as right margin (2% of the stage width).
  { x: 2200, y: 120, rot: -2, w: 900, h: 1044, depth: 0.35 },
];

function LoopVideo({ src, speed }: { src: string; speed: number }) {
  const ref = React.useCallback(
    (el: HTMLVideoElement | null) => {
      if (el) el.playbackRate = speed;
    },
    [speed],
  );
  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      className="h-full w-full object-cover"
    />
  );
}

// lg breakpoint (1024px), same value grid.tsx's own breakpoints use.
const DESKTOP_QUERY = "(min-width: 1024px)";

export function CollageFocus() {
  const [scale, setScale] = React.useState(0);
  const hostRef = React.useRef<HTMLDivElement | null>(null);

  // `hidden lg:block` alone only hides this visually — the browser still
  // fetches every image/video referenced inside on every device, video
  // included (5MB+). Below lg, this component is never seen at all, so
  // its media has no reason to ever be requested — gating the *mount*
  // (not just the CSS) on a real matchMedia check stops that fetch
  // entirely on mobile instead of just hiding its result.
  const [isDesktop, setIsDesktop] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    setScale(host.getBoundingClientRect().width / DESIGN_WIDTH);
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / DESIGN_WIDTH);
    });
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  // Scaled to real on-screen px here (not via a CSS transform) so Floating's
  // translate3d — already computed from real pointer coordinates — never
  // ends up nested inside a `transform: scale` ancestor that would shrink
  // it again.
  const tileImage = (i: number) => (i === SECOND_TILE_INDEX ? SECOND_TILE_IMAGE : THIRD_TILE_IMAGE);

  const tiles = CARDS.map((c, i) => ({
    ...c,
    image: tileImage(i),
    scaledX: c.x * scale,
    scaledY: c.y * scale,
    scaledW: c.w * scale,
    scaledH: c.h * scale,
  }));

  return (
    <div
      ref={hostRef}
      className="relative hidden w-full overflow-visible lg:block"
      style={{ height: STAGE_HEIGHT * scale }}
    >
      {!isDesktop ? null : (
      <Floating sensitivity={1} easingFactor={0.05}>
        {tiles.map((tile, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: tile.scaledX,
              top: tile.scaledY,
              width: tile.scaledW,
              height: tile.scaledH,
              transform: `rotate(${tile.rot}deg)`,
              // experiments2-crop.jpg sits under all 4 other tiles, including
              // the video square (i=0) that now overlaps above it — array
              // order alone (zIndex: i) would put it over the video instead.
              // Floor is 0, not -1: the host div is `position:relative`
              // with z-index:auto, so it never opens its own stacking
              // context — a negative z-index here escapes past it into the
              // *parent* section's stacking context and can sink behind an
              // ancestor's own background (the black corridor bg), which is
              // what made the card vanish outright instead of just moving
              // behind its siblings.
              zIndex: i === SECOND_TILE_INDEX ? 0 : i + 1,
              transformOrigin: "center center",
            }}
          >
            <FloatingElement depth={tile.depth} className="absolute inset-0">
              {i === VIDEO_TILE_INDEX ? (
                <div className="relative h-full w-full overflow-hidden">
                  <LoopVideo src={VIDEO_SRC} speed={VIDEO_SPEED} />
                </div>
              ) : i === BADGE_TILE_INDEX ? (
                // .bento-item's bg/radius/text colors all come from CSS vars
                // set on .shaders-app[data-theme] (shaders.css) — without
                // this scope wrapper they're unset and the card renders
                // bg-less/square. .shaders-app's own base rule sets
                // width:100vw;height:100vh — inline width/height:100% here
                // overrides that (inline always beats external stylesheet
                // specificity) so the wrapper stays sized to the tile.
                <div className="shaders-app h-full w-full" data-theme="light" style={{ width: "100%", height: "100%" }}>
                  <BadgeAvatarStatic image={BADGE_TILE_IMAGE} />
                </div>
              ) : (
                <div className="relative h-full w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tile.image.src}
                    alt={tile.image.alt}
                    loading="eager"
                    className="h-full w-full object-cover"
                    // Zoomed past the container's own edges (not a container
                    // resize) — object-cover already fills the box, this
                    // just pushes the image itself in further.
                    style={
                      i === SECOND_TILE_INDEX
                        ? { transform: "scale(1.03)" }
                        : i === THIRD_TILE_INDEX
                          // objectPosition top so object-cover crops from the
                          // bottom, not both edges — box got 25% taller than
                          // the image's own ratio, keep the image's top
                          // pinned to the card's top instead of re-centering.
                          ? { transform: "scale(1.1)", objectPosition: "top" }
                          : undefined
                    }
                  />
                </div>
              )}
            </FloatingElement>
          </div>
        ))}
      </Floating>
      )}
    </div>
  );
}
