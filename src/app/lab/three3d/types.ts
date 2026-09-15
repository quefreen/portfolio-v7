import type { CameraRig } from "./cameraRig";

export interface ModelTransform {
  scale: number;
  rotX: number;
  rotY: number;
  offsetX: number;
  offsetY: number;
  centerNonce: number;
}

export interface FillSpec {
  type: "solid" | "linear" | "radial";
  c1: string;
  c2: string;
}

// Options the 3D stage hands to `initCartoon` — a live-read bridge into the
// Zustand store so slider drags don't force a full effect re-init.
export interface Effect3DOptions {
  modelUrl?: string;
  getParams?: () => Record<string, unknown>;
  getModel?: () => ModelTransform;
  getPartFills?: () => Record<string, FillSpec>;
  getSelectedPart?: () => string | null;
  onParts?: (keys: string[]) => void; // effect reports colourable groups
  onPickPart?: (key: string | null) => void; // click-to-pick result
  getBgFill?: () => FillSpec;
  getBgTex?: () => { amount: number; scale: number };
  getSunShadow?: () => number; // sun shadow / hardness 0..100
  getSunlight?: () => number; // window-light intensity 0..100
  getSunMask?: () => string | null; // window gobo texture url
  getSunMaskTransform?: () => { scale: number; offX: number; offY: number };
  // effect hands out a camera handle (null on teardown) — drives the view gizmo
  onCamera?: (rig: CameraRig | null) => void;
}
