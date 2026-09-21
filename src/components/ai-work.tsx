"use client";

import * as React from "react";
import { Container, Grid } from "./grid";
import { ImageStreamHero } from "./ui/image-stream-hero";
import { CornerMasks } from "./ui/corner-masks";
import { MagneticLink } from "./ui/magnetic-link";
import { CollageFocus } from "./ui/collage-focus";

// Cards are sized in cqw (a % of the corridor's own width), and the
// corridor is full-bleed (viewport width), so the tallest on-screen card's
// height in px isn't known until the browser has actually laid it out.
// EXIT_HEIGHT is the same value passed to `path.exitHeight` below — the
// biggest a card ever gets, at u=1 (see image-stream-hero.tsx's `scale`).
const EXIT_HEIGHT_CQW = 41.92;
const MARGIN_PX = 48;
// Original tuning was axis=30/axisExit=20 on a 900px-tall box — a 90px
// "rise" as a card nears the front. Kept as a ratio of the box height so
// the animation's character survives the box shrinking to fit content.
const RISE_RATIO = 90 / 900;

const SHADER_FILE_COUNT = 11;

// Fixed order — same on server and client, so there's nothing to reconcile
// after mount. A client-side reshuffle used to run here, but the corridor
// eager-loads whichever files land in each rail's first few slots (see
// image-stream-hero.tsx), so SSR eager-loaded one set and the reshuffle
// immediately eager-loaded a second, different set — doubling the number
// of shader images actually fetched on every visit for no visual benefit
// (still just "some shuffled-looking order" either way).
const shaderFiles = Array.from({ length: SHADER_FILE_COUNT }, (_, i) => `shader-quefreen-${i + 1}.jpg`);

// Left and right rails read different cycle orders (right starts at index 0,
// left at index 1) so a card at the same position i is never the same image
// on both sides.
const makeImages = (shaderFiles: string[], offset: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const file = shaderFiles[(i + offset) % shaderFiles.length];
    return {
      src: `/shaders/${file}`,
      alt: `AI work ${i + 1}`,
      // placeholder — testing the hover-pause/click interaction until real case links exist
      href: "https://www.google.com",
      target: "_blank",
    };
  });

const rightImages = makeImages(shaderFiles, 0);
const leftImages = makeImages(shaderFiles, 1);

// Mirrors CollageFocus's 4 desktop cards (collage-focus.tsx) as plain
// static images — the video loop / MatrixOrb interactivity there isn't
// worth building twice for a small tiled grid, so these are static
// stand-ins for the two dynamic ones: shaders-poster.jpg is shaders.mp4's
// own first frame (ffmpeg-extracted), shader-quefreen-12.jpg is the same
// shot BadgeAvatarStatic uses as its orb's maskSource.
const mobileExperiments = [
  { src: "/shaders-poster.jpg", alt: "AI experiment" },
  { src: "/experiments2-crop.jpg", alt: "AI experiment" },
  { src: "/experiments.jpg", alt: "AI experiment" },
  { src: "/shaders/shader-quefreen-12.jpg", alt: "AI experiment" },
];

// Shared between the desktop/tablet overlay (pinned over the corridor,
// md+) and the mobile block (normal flow, below the corridor, <md) — same
// content, different wrapper/position at each call site.
function ExperimentsCopy() {
  return (
    <>
      <h2 className="text-marker text-background">Experiments</h2>
      <p className="max-w-xl text-p text-background/80">
        A space for things made outside of work, to learn,
        {/* Manual break tuned for desktop's wider column — on mobile it
            fights the natural wrap and splits the sentence oddly, so it's
            display:none there and the text just wraps on its own. */}
        <br className="hidden md:inline" />
        to experiment, to play. No brief, no deadline. Just curiosity.
      </p>

      {/* Cut corners via CornerMasks — same anatomy as the nav's own
          rest-state pill (gooey-nav.tsx), not border-radius. Hover is
          a bg-color swap, not scale: scaling this box would scale
          the corner-mask SVGs with it, and at a fractional scale
          factor the mask's cutout edge and the box's own solid bg
          round to different sub-pixels — the hairline seam from
          before. A color swap doesn't resize the box, so it's safe.
          Magnetic pull (MagneticLink) is translate-only, so it never
          hits that issue either. Orange is the same accent used for
          the active tab in the Lab's own panel (shaders.css
          .panel-tabs .bento-action-btn[aria-selected="true"]). */}
      <MagneticLink
        href="/lab"
        className="pointer-events-auto relative mt-sp-1 inline-block bg-white px-6 py-3 text-p text-black transition-colors duration-200 hover:bg-[#FF3E02] hover:text-white"
      >
        AI Lab
        <CornerMasks fill="#171717" size={8} />
      </MagneticLink>
    </>
  );
}

export function AiWork() {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  // Fallback for the very first paint, before ResizeObserver has measured
  // an actual width — matches the old fixed height so there's no flash.
  const [height, setHeight] = React.useState(900);

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const width = el.getBoundingClientRect().width;
      // Below md, the box is no longer sized to hold an overlaid text
      // block at its bottom (that copy now renders after it — see
      // ExperimentsCopy's md:hidden usage below), so it doesn't need room
      // for the card's peak ("exit") size either: most of the animation
      // cycle shows a smaller card (scale grows geometrically with u, not
      // linearly, so it spends more time small than big), and the
      // peak-sized formula was leaving that in-between state looking like
      // a lot of empty black underneath. A flat, much smaller height still
      // works with the same axis/axisExit math (both are already kept as
      // ratios of height for exactly this reason) — it just clips the
      // peak card a bit more eagerly, which overflow-hidden already
      // handles by design.
      if (width < 768) {
        setHeight(200);
        return;
      }
      const maxCardPx = (EXIT_HEIGHT_CQW / 100) * width;
      setHeight(Math.min(620, Math.round(maxCardPx + MARGIN_PX)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // axisExit is where the biggest (frontmost) card's top edge sits — pin
  // it MARGIN_PX from the top. No bottom margin: the box is capped at
  // 620px and clips (overflow-hidden) whatever runs past it.
  const axisExit = (MARGIN_PX / height) * 100;
  const axis = ((MARGIN_PX + RISE_RATIO * height) / height) * 100;

  return (
    <section className="mt-sp-2 w-full">
      {/* full-bleed — breaks out of the container/columns on purpose */}
      <div ref={wrapRef}>
        <ImageStreamHero
          images={rightImages}
          imagesLeft={leftImages}
          speed={40.5}
          axis={axis}
          axisExit={axisExit}
          // Fewer cards per rail = more phase-gap between consecutive ones,
          // so each card's width actually reads instead of overlapping the next.
          cards={4}
          // Height +50% — cardHeight/birthHeight/exitHeight scaled together
          // so width and depth (z) stay put. Width +50% is just cardWidth —
          // it's not part of the size/depth math, so nothing else to touch.
          path={{
            cardWidth: 40.5,
            cardHeight: 22.78,
            birthHeight: 2.37,
            exitHeight: EXIT_HEIGHT_CQW,
          }}
          className="w-full"
          style={{
            height: `${height}px`,
            // Split lines up with the cards' birth axis (top edge of the
            // smallest, newborn cards at centre), not the box's own middle.
            background: `linear-gradient(to bottom, var(--background) ${axis}%, var(--foreground) ${axis}%)`,
          }}
        >
          {/* z-index above the cards' own (huge, animated) stacking values.
              Pinned to the bottom edge of the corridor box. md+ only —
              below md this same copy renders in normal flow below the
              corridor instead (see the md:hidden block right after), so
              it's never overlaid on top of the moving cards on a small
              screen. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[999999] hidden flex-col items-center gap-sp-1 px-sp-2 pb-sp-4 text-center md:flex">
            <ExperimentsCopy />
          </div>
        </ImageStreamHero>
      </div>

      {/* Mobile-only mirror of the copy above — normal flow, below the
          corridor, not overlaid on it. Same black bg the corridor's own
          gradient already ends on, so there's no seam. */}
      <div className="flex flex-col items-center gap-sp-1 bg-foreground px-sp-2 pb-sp-4 pt-[40px] text-center md:hidden">
        <ExperimentsCopy />
      </div>

      {/* continues the corridor's black — same bg-foreground, no seam.
          pb-sp-5 only from md up: that's padding under the image grid
          (CollageFocus/its md..lg fallback), both hidden below md — below
          that this div holds no visible content, so the same 192px would
          just be dead black space before the footer. */}
      <div className="w-full bg-foreground pb-0 md:pb-sp-5">
        <Container fluid>
          {/* Osmo-style scattered photo pile, cursor-parallax, desktop
              only — 5 of the experiment shots at fixed positions/sizes
              (collage-focus.tsx), each drifting on hover. Constrained to
              the 12-col grid like everything else, even though the stage
              itself lays out in its own free-form px coordinates. */}
          <Grid>
            <div className="col-span-4 md:col-span-8 lg:col-span-12">
              <CollageFocus />
            </div>
          </Grid>

          {/* Tablet fallback only — the hover interaction doesn't exist on
              touch, so this covers md..lg with a plain 4-tile grid
              mirroring the same 4 cards CollageFocus shows on desktop.
              Hidden below md: on phone the corridor + AI Lab button is
              already the whole "Experiments" moment, nothing else needed
              underneath it. Wrapped in its own `hidden md:block` rather
              than relying on Grid's own `lg:hidden` alone, since that
              class competes with Grid's base `grid` display class instead
              of cleanly gating it. */}
          <div className="hidden md:block">
            {/* Pulled back to the 1264px (non-fluid) content width instead
                of the outer fluid Container's 1440px — these 4 standalone
                tiles read as loose/wide against the fluid cap, unlike
                CollageFocus above, which is a free-form px-positioned
                stage and isn't affected by this. */}
            <Container>
              <Grid className="lg:hidden">
                {mobileExperiments.map((img) => (
                  <div key={img.src} className="relative col-span-4 md:col-span-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="aspect-square w-full overflow-hidden rounded object-cover"
                    />
                    <CornerMasks fill="#171717" />
                  </div>
                ))}
              </Grid>
            </Container>
          </div>
        </Container>
      </div>
    </section>
  );
}
