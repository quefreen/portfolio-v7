export const LT_PATH =
  "M21.9668 21.9668C43.9336 -1.9204e-06 79.2887 -3.46582e-06 149.998 -6.55662e-06L-6.55671e-06 0L0 149.998C-3.09089e-06 79.2887 -4.63631e-06 43.9336 21.9668 21.9668Z";
export const RB_PATH =
  "M128.031 128.031C106.064 149.998 70.7094 149.998 -3.70743e-05 149.998L149.998 149.998L149.998 -9.91821e-05C149.998 70.7093 149.998 106.064 128.031 128.031Z";

type Corner = "lt" | "rt" | "rb" | "lb";

const ALL_CORNERS: Corner[] = ["lt", "rt", "rb", "lb"];

/**
 * Standard corner treatment for every card/image div in folio: an SVG
 * wedge at each corner, filled to match whatever sits behind the card,
 * scooping the corner instead of a plain rounded corner. Only two shapes
 * exist (top-left, bottom-right) — the other two corners reuse them
 * horizontally mirrored. Render as the last child of a `relative` (or
 * `absolute`) card/image container; pass `fill` to match that container's
 * own background so the cut blends in seamlessly.
 *
 * Pass `corners` to render a subset — e.g. a card that's only rounded on
 * top (a flat/cut bottom edge) should only get `["lt", "rt"]`, since a
 * wedge on a square corner would cut a scoop where there's no curve to
 * blend into.
 */
export function CornerMasks({
  fill,
  size = 36,
  corners = ALL_CORNERS,
}: {
  fill: string;
  size?: number;
  corners?: Corner[];
}) {
  return (
    <>
      {corners.includes("lt") && (
        <svg
          className="pointer-events-none absolute left-0 top-0"
          width={size}
          height={size}
          viewBox="0 0 150 150"
          fill="none"
        >
          <path d={LT_PATH} fill={fill} />
        </svg>
      )}
      {corners.includes("rt") && (
        <svg
          className="pointer-events-none absolute right-0 top-0 -scale-x-100"
          width={size}
          height={size}
          viewBox="0 0 150 150"
          fill="none"
        >
          <path d={LT_PATH} fill={fill} />
        </svg>
      )}
      {corners.includes("rb") && (
        <svg
          className="pointer-events-none absolute bottom-0 right-0"
          width={size}
          height={size}
          viewBox="0 0 150 150"
          fill="none"
        >
          <path d={RB_PATH} fill={fill} />
        </svg>
      )}
      {corners.includes("lb") && (
        <svg
          className="pointer-events-none absolute bottom-0 left-0 -scale-x-100"
          width={size}
          height={size}
          viewBox="0 0 150 150"
          fill="none"
        >
          <path d={RB_PATH} fill={fill} />
        </svg>
      )}
    </>
  );
}
