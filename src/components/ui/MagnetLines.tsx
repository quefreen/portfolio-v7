"use client";

import { CSSProperties, useEffect, useRef } from "react";
import "./MagnetLines.css";

type MagnetLinesProps = {
  rows?: number;
  columns?: number;
  containerSize?: string;
  lineColor?: string;
  lineWidth?: string;
  lineHeight?: string;
  baseAngle?: number;
  className?: string;
  style?: CSSProperties;
};

export default function MagnetLines({
  rows = 9,
  columns = 9,
  containerSize = "80vmin",
  lineColor = "#efefef",
  lineWidth = "1vmin",
  lineHeight = "6vmin",
  baseAngle = -10,
  className = "",
  style = {},
}: MagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll<HTMLSpanElement>("span");

    const onPointerMove = (pointer: { x: number; y: number }) => {
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const b = pointer.x - centerX;
        const a = pointer.y - centerY;
        const c = Math.sqrt(a * a + b * b) || 1;
        const r = (Math.acos(b / c) * 180) / Math.PI * (pointer.y > centerY ? 1 : -1);

        item.style.setProperty("--rotate", `${r}deg`);
      });
    };

    const handleMouseMove = (e: MouseEvent) => onPointerMove({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);

    if (items.length) {
      const middleIndex = Math.floor(items.length / 2);
      const rect = items[middleIndex].getBoundingClientRect();
      onPointerMove({ x: rect.x, y: rect.y });
    }

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className={`magnetLines-container ${className}`}
      style={
        {
          "--rows": rows,
          "--cols": columns,
          width: containerSize,
          height: containerSize,
          ...style,
        } as CSSProperties
      }
    >
      {Array.from({ length: rows * columns }).map((_, i) => (
        <span
          key={i}
          className="magnetLines-line"
          style={
            {
              "--rotate": `${baseAngle}deg`,
              backgroundColor: lineColor,
              width: lineWidth,
              height: lineHeight,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
