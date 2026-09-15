"use client";

import { ColorPillField, SelectField } from "../Fields";
import type { FillSpec } from "../../use3DStore";

const FILL_TYPE_OPTIONS = [
  { value: "solid", label: "Solid" },
  { value: "linear", label: "Linear" },
  { value: "radial", label: "Radial" },
];
const FILL_TYPE_OPTIONS_WITH_NONE = [{ value: "none", label: "Original" }, ...FILL_TYPE_OPTIONS];

// One colour/fill row — shared by daisy parts and the stage background. Type
// (Original / Solid / Linear / Radial) + start/centre colour + end/edge colour
// (gradients only) — same SelectField/ColorPillField as the rest of the panel.
export interface FillRowProps {
  label: string;
  fill: FillSpec | undefined; // undefined = Original
  allowNone?: boolean;
  onType: (type: "none" | "solid" | "linear" | "radial") => void;
  onColor: (which: "c1" | "c2", hex: string) => void;
  selected?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
}

export default function FillRow({ label, fill, allowNone, onType, onColor, selected, onEnter, onLeave }: FillRowProps) {
  const type: string = fill ? fill.type : "none";
  const c1 = fill?.c1 ?? "#cccccc";
  const c2 = fill?.c2 ?? "#ffffff";
  const isGrad = type === "linear" || type === "radial";

  return (
    <div className={`fill-row${selected ? " fill-row--selected" : ""}`} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <SelectField
        label={label}
        value={type}
        onChange={(v) => onType(v as "none" | "solid" | "linear" | "radial")}
        options={allowNone ? FILL_TYPE_OPTIONS_WITH_NONE : FILL_TYPE_OPTIONS}
      />
      {type !== "none" && (
        <ColorPillField label={isGrad ? "Start" : "Color"} value={c1} onChange={(hex) => onColor("c1", hex)} />
      )}
      {isGrad && <ColorPillField label="End" value={c2} onChange={(hex) => onColor("c2", hex)} />}
    </div>
  );
}
