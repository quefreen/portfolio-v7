"use client";

import { useRef, useState } from "react";
import { animate } from "motion/react";
import { oklchToHex } from "@/app/lab/color";
import { cn } from "@/lib/utils";

export type PaletteProps = {
  /** How many swatches — 3 to 5. */
  count?: number;
  /** Swatch corner radius at rest, 0–29px. */
  corner?: number;
  /** How quickly a colour changes, 0–100. */
  morph?: number;
  /** Called with the new hex colors once a shuffle completes. */
  onChange?: (colors: string[]) => void;
  /** Shown at rest instead of a fresh random ramp — e.g. the palette
   * something else already has active, so this only overwrites it once the
   * user actually shuffles. */
  colors?: string[];
  /** Set false to render only the shuffle button — e.g. when some other
   * element (like ColorList's own swatches) already shows the live colors,
   * so this doesn't need its own duplicate row. */
  showSwatches?: boolean;
  className?: string;
};

/**
 * One hue family, ramped rather than spun: L runs light-to-deep across the
 * set and C peaks mid-ramp (a very light or very dark swatch has no gamut
 * left to be vivid in), so the set reads as chosen rather than as four
 * random hues that merely share a lightness curve. One set in three sends
 * the last swatch to the far side of the wheel — the odd complement that
 * keeps a run of generated sets from feeling like one set regenerated.
 */
export function ramp(count: number): string[] {
  const base = Math.random() * Math.PI * 2;
  const step = ((16 + Math.random() * 18) * Math.PI) / 180; // 16–34° apart
  const hues = Array.from({ length: count }, (_, i) => base + i * step);
  if (Math.random() < 1 / 3) hues[count - 1] += Math.PI;

  return hues.map((H, i) => {
    const p = count > 1 ? i / (count - 1) : 0;
    const L = 0.9 - p * 0.5;
    const C = 0.05 + Math.sin(p * Math.PI) * 0.105;
    return oklchToHex([L, C, H]);
  });
}

/**
 * Swatches swap without ever crossfading: each one draws into a circle,
 * the colour changes at that pivot (the least visible point to look at),
 * then it spreads back into its slot — a blur that's zero at rest and
 * rides the same envelope hides the pivot instead of smearing anything,
 * since every swatch is one solid colour at every frame. And they all go
 * at once — a staggered wave would say "sequence"; this is one set
 * replacing another in a single instant.
 */
export function Palette({
  count = 4,
  corner = 14,
  morph = 50,
  onChange,
  colors,
  showSwatches = true,
  className,
}: PaletteProps) {
  const clampedCount = Math.min(5, Math.max(3, Math.round(count)));
  const [display, setDisplay] = useState<string[]>(() =>
    colors && colors.length ? colors.slice(0, clampedCount) : ramp(clampedCount),
  );
  // Seeded from `display`'s own initial value — read as a plain render
  // value here, not as a ref access, so this is the sanctioned
  // useRef(initialValue) pattern rather than a write during render.
  const nowRef = useRef(display);
  const nextRef = useRef<string[]>([]);
  const [progress, setProgress] = useState(0);

  function shuffle() {
    nextRef.current = ramp(clampedCount);
    const duration = 0.85 - (morph / 100) * 0.5; // 0.85s (slow) .. 0.35s (fast)
    animate(0, 1, {
      duration,
      ease: "easeInOut",
      onUpdate: (t) => {
        setProgress(t);
        setDisplay(t >= 0.4 ? nextRef.current : nowRef.current);
      },
      onComplete: () => {
        nowRef.current = nextRef.current;
        setProgress(0);
        onChange?.(nextRef.current);
      },
    });
  }

  const env = Math.sin(Math.PI * progress);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {showSwatches && (
        <div className="flex gap-1.5">
          {display.map((hex, i) => (
            <div
              key={i}
              className="flex-1"
              style={{
                aspectRatio: "1 / 1",
                background: hex,
                borderRadius: `${corner + (9999 - corner) * env}px`,
                filter: env > 0.02 ? `blur(${env * 5}px)` : undefined,
              }}
            />
          ))}
        </div>
      )}
      <button type="button" className="action-btn action-btn--line" onClick={shuffle}>
        Random palette
      </button>
    </div>
  );
}
