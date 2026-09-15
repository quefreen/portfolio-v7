// The site's standard corner treatment (src/components/ui/corner-masks.tsx)
// fakes a scooped corner by overpainting a solid-color SVG wedge that
// matches whatever's behind it — fine against a flat background, but it
// can't reveal a live shader (a solid fill can't show motion). This reuses
// the exact same wedge curve, but as a real cutout: a `path('evenodd', …)`
// clip-path with the wedge as a hole subtracted from the container's
// rectangle, so whatever actually sits behind (in z-index terms) shows
// through for real.
const WEDGE_REF = 150;
const WEDGE_INNER = 21.9668;
const WEDGE_CTRL_A = 43.9336;
const WEDGE_CTRL_B = 79.2887;

function topLeftWedge(size: number) {
  const k = size / WEDGE_REF;
  const p0x = WEDGE_INNER * k;
  const p0y = WEDGE_INNER * k;
  return [
    `M${p0x} ${p0y}`,
    `C${WEDGE_CTRL_A * k} 0 ${WEDGE_CTRL_B * k} 0 ${size} 0`,
    `L0 0`,
    `L0 ${size}`,
    `C0 ${WEDGE_CTRL_B * k} 0 ${WEDGE_CTRL_A * k} ${p0x} ${p0y}`,
    "Z",
  ].join(" ");
}

function topRightWedge(width: number, size: number) {
  const k = size / WEDGE_REF;
  const p0x = width - WEDGE_INNER * k;
  const p0y = WEDGE_INNER * k;
  return [
    `M${p0x} ${p0y}`,
    `C${width - WEDGE_CTRL_A * k} 0 ${width - WEDGE_CTRL_B * k} 0 ${width - size} 0`,
    `L${width} 0`,
    `L${width} ${size}`,
    `C${width} ${WEDGE_CTRL_B * k} ${width} ${WEDGE_CTRL_A * k} ${p0x} ${p0y}`,
    "Z",
  ].join(" ");
}

/**
 * Rectangle (width×height) with the top-left and top-right corners cut away
 * using the same wedge curve as CornerMasks, `size` px per side — a real
 * hole via evenodd, not an overpainted solid color. Returns a full
 * `clip-path` value (the fill-rule keyword goes outside the quoted path
 * string in the `path()` syntax, so it's composed here rather than left to
 * the caller).
 */
export function topCornerScoopClipPath(width: number, height: number, size = 36) {
  const rect = `M0 0 L${width} 0 L${width} ${height} L0 ${height} Z`;
  const d = `${rect} ${topLeftWedge(size)} ${topRightWedge(width, size)}`;
  return `path(evenodd, '${d}')`;
}
