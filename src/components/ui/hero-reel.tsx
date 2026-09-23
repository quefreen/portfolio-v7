"use client";

import * as React from "react";

// Filenames inside public/_hero/images/.
const HERO_IMAGES = [
  "01.webp",
  "02.webp",
  "03.webp",
  "04.webp",
  "05.webp",
  "06.webp",
  "07.webp",
  "08.webp",
  "09.webp",
  "10.webp",
];

// Module-level Math.random() would run once on the server and again on the
// client with a different result, mismatching the two renders — so the
// order below is only ever the deterministic, authored one (SSR/first
// paint); shuffling happens client-side after mount instead (see below).
function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export interface HeroReelProps {
  /** Filenames (resolved against `basePath`) or full URLs. Defaults to the bundled set. */
  images?: string[];
  /** Prefix for bare filenames. */
  basePath?: string;
  /** Ms each photo stays on screen before the hard cut to the next one. */
  holdMs?: number;
  className?: string;
}

/**
 * Flashing-photo hero: one photo at a time, hard cut, no fade —
 * plain `<img src>` swap on a timer. Fills its parent.
 */
export function HeroReel({
  images = HERO_IMAGES,
  basePath = "/_hero/images/",
  holdMs = 620,
  className = "",
}: HeroReelProps) {
  const [order, setOrder] = React.useState(images);
  const [i, setI] = React.useState(0);

  React.useEffect(() => {
    setOrder(shuffle(images));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    if (order.length === 0) return;
    const id = setInterval(() => setI((v) => (v + 1) % order.length), holdMs);
    return () => clearInterval(id);
  }, [order, holdMs]);

  if (order.length === 0) return null;

  const current = order[i];
  const src = /^(https?:)?\//.test(current) ? current : `${basePath}${current}`;

  return (
    <div className={`flex h-full w-full items-center justify-center overflow-hidden bg-white ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="h-full w-full object-contain" />
    </div>
  );
}
