// The 3 shaders shown on gradlab.app ("Theme 1/2/3") — exact param sets pulled
// from the live app's bundle. More presets get added to this array later.

export type ShaderParams = {
  colors: string[];
  colorMode: 0 | 1 | 2; // RGB / OKLCH / OKLAB
  blendBias: number; // 0..100
  blendSharp: number; // 0..100
  type: number; // algorithm id, 0..12
  zoom: number; // 0..100
  speed: number; // 0..100
  liquid: number; // 0..100
  morph: number; // 0..100
  rotation: number; // 0..360
  panX: number;
  panY: number;
  grain: number; // 0..100
  grainBlend: string; // css mix-blend-mode
  artEnable: boolean;
  artType: number; // 0..3 dither pattern
  artSize: number; // 1..30
  artShape: number; // 0..5
  artContrast: number; // 0..100
  // Only used when type === GEM_SMOKE_TYPE (controls-config.ts) — props for
  // @paper-design/shaders-react's <GemSmoke>.
  gemColorBack: string;
  gemColorInner: string;
  gemInnerDistortion: number; // 0..1
  gemOuterDistortion: number; // 0..1
  gemOuterGlow: number; // 0..1
  gemInnerGlow: number; // 0..1
  gemOffset: number; // -1..1
  gemAngle: number; // 0..360
  gemSize: number; // 0..1
  gemShape: string; // none | circle | daisy | diamond | metaballs
  asciiEnable: boolean;
  asciiMode: number; // 0 dynamic bg / 1 heatmap decay
  asciiSize: number;
  asciiSpacing: number;
  asciiFont: number;
  asciiColor: string;
  asciiBlend: string;
  asciiDecay: number;
  asciiRadius: number;
  asciiSmooth: number;
  asciiGravity: number;
  asciiCharset: string;
  asciiCustom: string;
};

export type ShaderPreset = {
  id: string;
  label: string;
  params: ShaderParams;
};

export const SHADER_PRESETS: ShaderPreset[] = [
  {
    id: "theme1",
    label: "Shader 1",
    params: {
      colors: ["#FB7C47", "#E1B8FF", "#0883F7", "#FF4FA3"],
      colorMode: 1,
      blendBias: 65,
      blendSharp: 0,
      type: 11,
      zoom: 18,
      speed: 25,
      liquid: 25,
      morph: 69,
      rotation: 80,
      panX: -1.411,
      panY: 0.64,
      grain: 20,
      grainBlend: "overlay",
      artEnable: false,
      artType: 3,
      artSize: 5.3,
      artShape: 1,
      artContrast: 30,
      gemColorBack: "#f0efea",
      gemColorInner: "#fafaf5",
      gemInnerDistortion: 0.8,
      gemOuterDistortion: 0.6,
      gemOuterGlow: 0.55,
      gemInnerGlow: 1,
      gemOffset: 0,
      gemAngle: 0,
      gemSize: 0.8,
      gemShape: "diamond",
      asciiEnable: true,
      asciiMode: 1,
      asciiSize: 22,
      asciiSpacing: 1,
      asciiFont: 14,
      asciiColor: "#ffffff",
      asciiBlend: "overlay",
      asciiDecay: 20,
      asciiRadius: 50,
      asciiSmooth: 60,
      asciiGravity: 0,
      asciiCharset: "code",
      asciiCustom: "",
    },
  },
  {
    id: "theme2",
    label: "Shader 2",
    params: {
      colors: ["#FFFFFF", "#DCB8FF", "#295EFF", "#FF666E"],
      colorMode: 1,
      blendBias: 87,
      blendSharp: 0,
      type: 12,
      zoom: 52,
      speed: 70,
      liquid: 100,
      morph: 12,
      rotation: 194,
      panX: 0.548,
      panY: 0.468,
      grain: 25,
      grainBlend: "screen",
      artEnable: true,
      artType: 3,
      artSize: 6,
      artShape: 0,
      artContrast: 20,
      gemColorBack: "#f0efea",
      gemColorInner: "#fafaf5",
      gemInnerDistortion: 0.8,
      gemOuterDistortion: 0.6,
      gemOuterGlow: 0.55,
      gemInnerGlow: 1,
      gemOffset: 0,
      gemAngle: 0,
      gemSize: 0.8,
      gemShape: "diamond",
      asciiEnable: true,
      asciiMode: 1,
      asciiSize: 22,
      asciiSpacing: 1,
      asciiFont: 14,
      asciiColor: "#ffffff",
      asciiBlend: "overlay",
      asciiDecay: 20,
      asciiRadius: 50,
      asciiSmooth: 50,
      asciiGravity: 0,
      asciiCharset: "code",
      asciiCustom: "",
    },
  },
  {
    id: "theme3",
    label: "Shader 3",
    params: {
      colors: ["#C6E7F6", "#6FA8EC", "#6C68C6", "#423752"],
      colorMode: 1,
      blendBias: 1,
      blendSharp: 0,
      type: 9,
      zoom: 33,
      speed: 8,
      liquid: 25,
      morph: 0,
      rotation: 0,
      panX: 1.256,
      panY: 0.502,
      grain: 15,
      grainBlend: "overlay",
      artEnable: false,
      artType: 3,
      artSize: 6.0,
      artShape: 1,
      artContrast: 40,
      gemColorBack: "#f0efea",
      gemColorInner: "#fafaf5",
      gemInnerDistortion: 0.8,
      gemOuterDistortion: 0.6,
      gemOuterGlow: 0.55,
      gemInnerGlow: 1,
      gemOffset: 0,
      gemAngle: 0,
      gemSize: 0.8,
      gemShape: "diamond",
      asciiEnable: true,
      asciiMode: 1,
      asciiSize: 22,
      asciiSpacing: 1.0,
      asciiFont: 14,
      asciiColor: "#ffffff",
      asciiBlend: "overlay",
      asciiDecay: 20,
      asciiRadius: 50,
      asciiSmooth: 50,
      asciiGravity: 5,
      asciiCharset: "code",
      asciiCustom: "",
    },
  },
];
