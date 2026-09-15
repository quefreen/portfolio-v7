// Ported from the reference AdmitOneTicket component's `ticketClipPath`
// (rounded rect + a pair of circular notches marking a "tear line"), rotated
// 90°: the notches sit on the left/right edges instead of top/bottom, and
// the small "stub" zone is on top instead of on the right. Radii are
// computed in real measured pixels (not %) so the notches stay perfectly
// circular regardless of the card's own aspect ratio — a fractional/
// objectBoundingBox clip-path would stretch them into ellipses instead.
export const TICKET_NOTCH_GEOMETRY = {
  cornerRadius: 25 / 741,
  notchRadius: 21 / 741,
  // Fraction of height taken by the small top zone — the complement of the
  // original ticket's main-body fraction (562/741), so the proportions read
  // the same, just transposed from horizontal to vertical.
  topFraction: 1 - 562 / 741,
};

export function verticalTicketClipPath(
  width: number,
  height: number,
  geometry = TICKET_NOTCH_GEOMETRY,
) {
  const r = geometry.cornerRadius * width;
  const n = geometry.notchRadius * width;
  const py = geometry.topFraction * height;
  return [
    `M ${r} 0`,
    `L ${width - r} 0`,
    `A ${r} ${r} 0 0 0 ${width} ${r}`,
    `L ${width} ${py - n}`,
    `A ${n} ${n} 0 0 0 ${width} ${py + n}`,
    `L ${width} ${height - r}`,
    `A ${r} ${r} 0 0 0 ${width - r} ${height}`,
    `L ${r} ${height}`,
    `A ${r} ${r} 0 0 0 0 ${height - r}`,
    `L 0 ${py + n}`,
    `A ${n} ${n} 0 0 0 0 ${py - n}`,
    `L 0 ${r}`,
    `A ${r} ${r} 0 0 0 ${r} 0`,
    "Z",
  ].join(" ");
}
