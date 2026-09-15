type Rect = { x: number; y: number; w: number; h: number };
type Orientation = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const TINY_W = 22;
const TINY_H = 14;

const VARIANTS: Record<Orientation, { canvasW: number; canvasH: number; big: Rect; medium: Rect }> = {
  "top-right": { canvasW: 285, canvasH: 275, big: { x: 0.5, y: 94.5, w: 272, h: 179 }, medium: { x: 243.5, y: 0.5, w: 40, h: 26 } },
  "top-left": { canvasW: 273, canvasH: 356, big: { x: 0.5, y: 175.5, w: 272, h: 179 }, medium: { x: 51.5, y: 0.5, w: 40, h: 26 } },
  "bottom-left": { canvasW: 273, canvasH: 258, big: { x: 0.5, y: 0.5, w: 272, h: 179 }, medium: { x: 77.5, y: 230.5, w: 40, h: 26 } },
  "bottom-right": { canvasW: 331, canvasH: 258, big: { x: 0.5, y: 0.5, w: 272, h: 179 }, medium: { x: 289.5, y: 230.5, w: 40, h: 26 } },
};

const CORNER_KEYS = ["tl", "tr", "br", "bl"] as const;

function rectCorners(r: Rect) {
  return {
    tl: [r.x, r.y] as const,
    tr: [r.x + r.w, r.y] as const,
    br: [r.x + r.w, r.y + r.h] as const,
    bl: [r.x, r.y + r.h] as const,
  };
}

export function ProjectionFrustum({
  orientation = "top-right",
  className = "",
}: {
  orientation?: Orientation;
  className?: string;
}) {
  const v = VARIANTS[orientation];
  const big = rectCorners(v.big);
  const medium = rectCorners(v.medium);
  const tiny = rectCorners({
    x: v.medium.x + (v.medium.w - TINY_W) / 2,
    y: v.medium.y + (v.medium.h - TINY_H) / 2,
    w: TINY_W,
    h: TINY_H,
  });

  return (
    <svg viewBox={`0 0 ${v.canvasW} ${v.canvasH}`} className={`text-foreground ${className}`}>
      {CORNER_KEYS.map((key) => (
        <line
          key={key}
          x1={medium[key][0]}
          y1={medium[key][1]}
          x2={big[key][0]}
          y2={big[key][1]}
          stroke="currentColor"
          strokeWidth={1}
        />
      ))}

      <rect x={v.big.x} y={v.big.y} width={v.big.w} height={v.big.h} fill="none" stroke="currentColor" strokeWidth={1} />

      <rect
        x={v.medium.x}
        y={v.medium.y}
        width={v.medium.w}
        height={v.medium.h}
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
      />

      <rect x={tiny.tl[0]} y={tiny.tl[1]} width={TINY_W} height={TINY_H} fill="currentColor" />
    </svg>
  );
}
