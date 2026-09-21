"use client";

import * as React from "react";
import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";

const items = [
  {
    name: "Open Motion Studio",
    src: "/Rectangle 53.jpg",
    video: "/openmotion.mp4",
    rate: 0.5,
    href: "https://motionopen.vercel.app/",
  },
  {
    name: "Lurker",
    src: "/Rectangle 54.jpg",
    video: "/lurker.mp4",
    rate: 1.5,
    overlay: "/logo_lurkergg.gif",
    href: "https://lurker.gg",
  },
  {
    name: "No Boring Data",
    src: "/Rectangle 55.jpg",
    video: "/noboringcharts.mp4",
    rate: 0.5,
    scale: 1.1,
    grayscale: true,
    label: "WIP",
  },
];

// Videos only start downloading once their card nears the viewport —
// these are multi-MB files and there are three of them stacked in one
// section, so eager autoplay on mount would load all three upfront
// regardless of scroll position.
function LazyLoopingVideo({
  video,
  rate,
  scale,
  grayscale,
}: {
  video: string;
  rate?: number;
  scale?: number;
  grayscale?: boolean;
}) {
  const elRef = React.useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        observer.disconnect();
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={(el) => {
        elRef.current = el;
        if (el && rate) el.playbackRate = rate;
      }}
      src={inView ? video : undefined}
      autoPlay={inView}
      loop
      muted
      playsInline
      preload="none"
      className="h-full w-full object-cover"
      style={{
        transform: scale ? `scale(${scale})` : undefined,
        filter: grayscale ? "grayscale(1)" : undefined,
      }}
    />
  );
}

export function BuiltAndShipped() {
  return (
    <section className="mt-sp-5 mb-sp-5 flex w-full flex-col gap-sp-2">
      {/* Plain (non-fluid) Container — same max-w-desktop cap and gutters
          as the reference 12-col grid (grid-overlay.tsx), so span-12 text
          lines up with it exactly, independent of the fluid cards below. */}
      <Container>
        <Grid>
          <h2 className="col-span-4 text-marker text-foreground md:col-span-8 lg:col-span-12">
            built and shipped
          </h2>
        </Grid>
      </Container>

      {/* max-w-[1456px]! overrides Container fluid's shared 1440px cap
          (--container-desktop-media) — scoped to just this cards row, not
          the shared token, since other `fluid` Containers elsewhere rely
          on the 1440px value. lg:px-0! zeroes fluid's own lg:px-12 side
          padding so the cards fill the full 1456px instead of the 1360px
          left after that 48px-per-side padding. */}
      <Container fluid className="lg:max-w-[1456px]! lg:px-0!">
        <Grid>
          {items.map(({ src, video, rate, scale, grayscale, overlay, href, label }) => {
            const card = (
              <div className="relative aspect-square w-full overflow-hidden bg-zinc-200">
                {video ? (
                  <LazyLoopingVideo video={video} rate={rate} scale={scale} grayscale={grayscale} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt="" className="h-full w-full object-cover" />
                )}
                {overlay && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={overlay}
                    alt=""
                    className="absolute left-1/2 top-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2"
                  />
                )}
                {label && (
                  <p
                    className="absolute left-1/2 top-1/2 whitespace-nowrap text-white"
                    style={{
                      fontSize: 96,
                      fontWeight: 570,
                      letterSpacing: "-0.02em",
                      transform: "translate(-50%, -50%) scaleX(0.8)",
                    }}
                  >
                    {label}
                  </p>
                )}
                <CornerMasks fill="#fafaf8" />
              </div>
            );

            return (
              <div key={src} className="col-span-4 md:col-span-4 lg:col-span-4">
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="w-full">
                    {card}
                  </a>
                ) : (
                  card
                )}
              </div>
            );
          })}
        </Grid>
      </Container>
    </section>
  );
}
