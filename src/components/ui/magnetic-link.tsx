"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Same damped spring feel as GooeyNav's own SPRING (gooey-nav.tsx) — pulls
// toward the cursor within its own box, offset scaled down (`strength`) so
// it reads as "magnetic" rather than 1:1 dragging, and eases back to rest
// on mouse-leave. Uses translate (x/y), never scale — a scaled box would
// re-rasterize any absolutely-positioned children (e.g. CornerMasks'
// corner-cut SVGs) at a slightly different sub-pixel edge than the box's
// own solid background, leaving a visible seam; a translate moves the
// whole composited box as one rigid unit, so nothing can misalign.
const SPRING = { stiffness: 200, damping: 20, mass: 0.5 } as const;

export function MagneticLink({
  href,
  strength = 0.4,
  className = "",
  children,
}: {
  href: string;
  strength?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, SPRING);
  const y = useSpring(my, SPRING);

  return (
    <motion.a
      href={href}
      className={className}
      style={{ x, y }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - rect.left - rect.width / 2) * strength);
        my.set((e.clientY - rect.top - rect.height / 2) * strength);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
