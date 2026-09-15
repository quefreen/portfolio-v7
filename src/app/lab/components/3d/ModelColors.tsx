"use client";

import { use3DStore } from "../../use3DStore";
import FillRow from "./FillRow";

// Friendly display names for the bundled daisy groups (keys stay unchanged).
const PART_LABELS: Record<string, string> = { Cube: "Center", Cylinder: "Stem", Plane: "Petals" };

// Per-part model colouring. Groups are detected generically by the effect and
// reported to the store. Click a part in the viewport to select/highlight its
// group here; hovering a row highlights that group in the viewport.
export default function ModelColors() {
  const parts = use3DStore((s) => s.parts);
  const partFills = use3DStore((s) => s.partFills);
  const selected = use3DStore((s) => s.selectedPart);
  const setPartFill = use3DStore((s) => s.setPartFill);
  const clearPartFill = use3DStore((s) => s.clearPartFill);
  const selectPart = use3DStore((s) => s.selectPart);

  if (parts.length === 0) {
    return <div className="control-hint">No model loaded yet.</div>;
  }

  return (
    <>
      {selected && (
        <button type="button" className="link-reset" onClick={() => selectPart(null)}>
          clear selection
        </button>
      )}
      <div className="control-hint">Click a part in the view to find its group.</div>
      {parts.map((key) => (
        <FillRow
          key={key}
          label={PART_LABELS[key] ?? key}
          fill={partFills[key]}
          allowNone
          selected={selected === key}
          onEnter={() => selectPart(key)}
          onLeave={() => selected === key && selectPart(null)}
          onType={(t) => (t === "none" ? clearPartFill(key) : setPartFill(key, { type: t }))}
          onColor={(which, hex) => setPartFill(key, { [which]: hex })}
        />
      ))}
    </>
  );
}
