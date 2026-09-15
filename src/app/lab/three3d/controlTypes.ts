// ── Control vocabulary — same 8 fixed types the 2D shader tab's own controls
// use, ported from the original project's `lib/types.ts` (trimmed to just the
// generic control shape; the 2D-template-specific types there don't apply here).
export type ControlType =
  | "slider" // numeric, inline editable value. needs min,max,step
  | "toggle" // two-state segmented (On/Off)
  | "pills" // single-select option row. needs options[]
  | "select" // dropdown. needs options[]
  | "color" // hex string
  | "xypad" // {x,y}
  | "upload" // file/url
  | "text"; // string

export interface ControlDef {
  key: string; // unique within the effect
  label: string; // shown in panel
  type: ControlType;
  min?: number;
  max?: number;
  step?: number; // slider
  options?: string[]; // pills / select / toggle
  default: number | string | boolean | { x: number; y: number };
}

export interface ControlGroup {
  title: string;
  controls: ControlDef[];
}

export function isOn(v: unknown): boolean {
  return v === "On" || v === true;
}
