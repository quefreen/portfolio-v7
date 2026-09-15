"use client";

import { ColorPillField, SliderField, ToggleField } from "../Fields";
import type { ControlDef } from "../../three3d/controlTypes";
import { isOn } from "../../three3d/controlTypes";

// Bridges the 3D effect's schema-declared controls (ControlDef — slider/toggle/
// color, the only types the daisy's "Painted Shader" schema actually uses) onto
// the exact same visual primitives the 2D "Components" tab renders with, so
// both tabs read as one shared control language rather than two different UIs.
export function SchemaField({
  def,
  value,
  onChange,
}: {
  def: ControlDef;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  switch (def.type) {
    case "slider":
      return (
        <SliderField
          label={def.label}
          min={def.min ?? 0}
          max={def.max ?? 100}
          step={def.step ?? 1}
          value={Number(value)}
          onChange={onChange}
        />
      );
    case "toggle":
      return <ToggleField label={def.label} checked={isOn(value)} onChange={(v) => onChange(v ? "On" : "Off")} />;
    case "color":
      return <ColorPillField label={def.label} value={String(value)} onChange={onChange} />;
    default:
      return null;
  }
}
