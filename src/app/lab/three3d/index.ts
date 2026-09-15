import { initCartoon } from "./cartoon";
import { cartoonGroups } from "./cartoonControls";
import type { ControlGroup } from "./controlTypes";
import type { Effect3DOptions } from "./types";

export type { ControlGroup, ControlDef, ControlType } from "./controlTypes";
export { isOn } from "./controlTypes";
export type { Effect3DOptions, ModelTransform, FillSpec } from "./types";
export type { CameraRig, AxisKey, AxisSign } from "./cameraRig";

// ── 3D effect registry ──────────────────────────────────────────────────────
// Each 3D effect: an `init` that takes the stage container + the target canvas
// (+ live params/model) and returns a dispose(); `groups` declaring its control
// schema (right panel); and `defaultModel` (bundled .glb shown on first load).
export interface ThreeEffect {
  id: string;
  name: string;
  groups: ControlGroup[];
  defaultModel: string;
  init: (stage: HTMLElement, canvas: HTMLCanvasElement, opts?: Effect3DOptions) => () => void;
}

export const threeEffects: ThreeEffect[] = [
  { id: "cartoon", name: "Painted Shader", groups: cartoonGroups, defaultModel: "/3d/model/dayse.glb", init: initCartoon },
];

export function getThreeEffect(id: string): ThreeEffect | undefined {
  return threeEffects.find((e) => e.id === id);
}

// Flat default map for an effect (merged with user overrides at read time).
export function threeDefaults(id: string): Record<string, unknown> {
  const def = getThreeEffect(id);
  const v: Record<string, unknown> = {};
  if (def) for (const g of def.groups) for (const c of g.controls) v[c.key] = c.default;
  return v;
}
