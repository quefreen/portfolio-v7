"use client";

import { motion } from "motion/react";
import * as React from "react";

// Same mechanic as a shadcn "origin button": a filled shape scales in from
// wherever the pointer entered (or the center, on keyboard focus), sized
// to fully cover the box from that point. Square instead of circle — just
// the same math (getCoverDiameter) without the rounded-full.
const FILL_DURATION = 0.4;
const FILL_EASE = [0.16, 1, 0.3, 1] as const;
const FILL_COLOR = "#FF3E02";
const HOVER_TEXT_COLOR = "#ffffff";

function getCoverDiameter(width: number, height: number, x: number, y: number) {
  return Math.ceil(
    2 *
      Math.max(
        Math.hypot(x, y),
        Math.hypot(width - x, y),
        Math.hypot(x, height - y),
        Math.hypot(width - x, height - y),
      ),
  );
}

export function OriginFillLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  const linkRef = React.useRef<HTMLAnchorElement | null>(null);
  const [hovered, setHovered] = React.useState(false);
  const [origin, setOrigin] = React.useState({ x: 0, y: 0 });
  const [coverSize, setCoverSize] = React.useState(0);

  const updateOrigin = (x: number, y: number) => {
    const node = linkRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    setOrigin({ x, y });
    setCoverSize(getCoverDiameter(rect.width, rect.height, x, y));
  };

  return (
    <a
      ref={linkRef}
      href={href}
      className={`relative isolate inline-flex overflow-hidden transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${className}`}
      style={{ color: hovered ? HOVER_TEXT_COLOR : undefined }}
      onPointerEnter={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        updateOrigin(e.clientX - rect.left, e.clientY - rect.top);
        setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => {
        const node = linkRef.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        updateOrigin(rect.width / 2, rect.height / 2);
        setHovered(true);
      }}
      onBlur={() => setHovered(false)}
    >
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        style={{
          left: origin.x,
          top: origin.y,
          width: coverSize,
          height: coverSize,
          background: FILL_COLOR,
        }}
        initial={false}
        animate={{ scale: hovered && coverSize > 0 ? 1 : 0 }}
        transition={{ duration: FILL_DURATION, ease: FILL_EASE }}
      />
      <span className="relative z-10">{children}</span>
    </a>
  );
}
