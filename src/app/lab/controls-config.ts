// Slider / select registries, ported verbatim (labels, ranges, defaults, option
// lists) from gradlab.app's control-panel config so the UI matches 1:1.

export type SliderConfig = {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
};

export const SLIDERS: Record<string, SliderConfig> = {
  "blend-bias": { id: "blend-bias", label: "Levels", min: 1, max: 100, step: 1, value: 50 },
  "blend-sharp": { id: "blend-sharp", label: "Sharpness", min: 0, max: 100, step: 1, value: 0 },
  zoom: { id: "zoom", label: "Zoom", min: 0, max: 100, step: 1, value: 36 },
  speed: { id: "speed", label: "Animation Speed", min: 0, max: 100, step: 1, value: 15 },
  liquid: { id: "liquid", label: "Distortion", min: 0, max: 100, step: 1, value: 40 },
  morph: { id: "morph", label: "Morph Amount", min: 0, max: 100, step: 1, value: 0 },
  rotation: { id: "rotation", label: "Rotation", min: 0, max: 360, step: 1, value: 0 },
  grain: { id: "grain", label: "Grain Amount", min: 0, max: 100, step: 1, value: 15 },
  "art-size": { id: "art-size", label: "Dither Size", min: 1, max: 30, step: 0.1, value: 5.3 },
  "art-contrast": { id: "art-contrast", label: "Dither Contrast", min: 0, max: 100, step: 1, value: 30 },
  "gem-inner-distortion": { id: "gem-inner-distortion", label: "Inner Distortion", min: 0, max: 1, step: 0.01, value: 0.8 },
  "gem-outer-distortion": { id: "gem-outer-distortion", label: "Outer Distortion", min: 0, max: 1, step: 0.01, value: 0.6 },
  "gem-outer-glow": { id: "gem-outer-glow", label: "Outer Glow", min: 0, max: 1, step: 0.01, value: 0.55 },
  "gem-inner-glow": { id: "gem-inner-glow", label: "Inner Glow", min: 0, max: 1, step: 0.01, value: 1 },
  "gem-offset": { id: "gem-offset", label: "Offset", min: -1, max: 1, step: 0.01, value: 0 },
  "gem-angle": { id: "gem-angle", label: "Angle", min: 0, max: 360, step: 1, value: 0 },
  "gem-size": { id: "gem-size", label: "Size", min: 0, max: 1, step: 0.01, value: 0.8 },
};

/** Sentinel `type` value — not a branch in our own glsl.ts fragment shader
 * like the others, it tells ShaderSurface to mount
 * @paper-design/shaders-react's GemSmoke component instead of our internal
 * WebGL canvas. */
export const GEM_SMOKE_TYPE = 14;

export type SelectOption = { value: string; label: string };
export type SelectGroup = { group: string; options: SelectOption[] };

export const GEM_SHAPE_OPTIONS: SelectOption[] = [
  { value: "none", label: "None" },
  { value: "circle", label: "Circle" },
  { value: "daisy", label: "Daisy" },
  { value: "diamond", label: "Diamond" },
  { value: "metaballs", label: "Metaballs" },
];

export const ALGORITHM_OPTIONS: SelectGroup[] = [
  {
    group: "Fluid Blends",
    options: [
      { value: "9", label: "Ink Bloom" },
      { value: "10", label: "Liquid Pools" },
    ],
  },
  {
    group: "Layered Shapes",
    options: [
      { value: "11", label: "Core Glow" },
      { value: "12", label: "Liquid Depth" },
    ],
  },
  {
    group: "Image-Based",
    options: [{ value: "14", label: "Gem Smoke" }],
  },
];

export const GRAIN_BLEND_OPTIONS: SelectOption[] = [
  { value: "overlay", label: "Overlay" },
  { value: "screen", label: "Screen" },
  { value: "soft-light", label: "Soft Light" },
  { value: "color-dodge", label: "Color Dodge" },
  { value: "color-burn", label: "Color Burn" },
  { value: "luminosity", label: "Luminosity" },
];

export const ART_TYPE_OPTIONS: SelectOption[] = [
  { value: "0", label: "Random" },
  { value: "1", label: "2×2" },
  { value: "2", label: "4×4" },
  { value: "3", label: "8×8" },
];

export const ART_SHAPE_OPTIONS: SelectOption[] = [
  { value: "0", label: "Square" },
  { value: "1", label: "Circle" },
  { value: "2", label: "Triangle" },
  { value: "3", label: "Cross (+)" },
  { value: "4", label: "Vertical Lines" },
  { value: "5", label: "Horizontal Lines" },
];

export const COLOR_SPACE_OPTIONS: SelectOption[] = [
  { value: "0", label: "RGB" },
  { value: "1", label: "OKLCH" },
  { value: "2", label: "OKLAB" },
];

export const ASCII_CHARSETS: Record<string, string> = {
  standard: "@%#*+=-:. ",
  blocks: "██▓▒░ ",
  detailed:
    "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,'\"^`. ",
  minimal: "·■ ",
  binary: "01",
};
