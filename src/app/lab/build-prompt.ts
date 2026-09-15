import {
  ALGORITHM_OPTIONS,
  ART_SHAPE_OPTIONS,
  ART_TYPE_OPTIONS,
  COLOR_SPACE_OPTIONS,
  GEM_SHAPE_OPTIONS,
  GEM_SMOKE_TYPE,
  GRAIN_BLEND_OPTIONS,
} from "./controls-config";
import type { ShaderParams } from "./presets";

const SHOWS_MORPH_ROTATION = new Set([11, 12]);
const RENDER_STYLES = ALGORITHM_OPTIONS.flatMap((g) => g.options);

function labelFor(options: { value: string; label: string }[], value: string | number) {
  return options.find((o) => o.value === String(value))?.label ?? String(value);
}

/** The one part of the prompt that's actually dynamic — everything else
 * below (task framing, guidelines, questions, integration steps) is fixed
 * scaffolding text. Every value here is read fresh off whatever the user
 * has dialed in right now, not a fixed template. */
function buildVisualSpec(params: ShaderParams): string {
  const styleLabel = labelFor(RENDER_STYLES, params.type);
  const colorModeLabel = labelFor(COLOR_SPACE_OPTIONS, params.colorMode);
  const lines: string[] = [];

  lines.push(`Style: "${styleLabel}" — a soft, colorful, flowing ${styleLabel.toLowerCase()} composition with smooth, organic color blending.`);
  lines.push("");
  lines.push("Palette (in order):");
  params.colors.forEach((c, i) => lines.push(`  ${i + 1}. ${c.toUpperCase()}`));
  lines.push(`Color space: ${colorModeLabel}`);
  lines.push("");
  lines.push("Parameters:");
  lines.push(`- Color levels: ${params.blendBias}/100`);
  lines.push(`- Color sharpness: ${params.blendSharp}/100`);
  lines.push(`- Zoom: ${params.zoom}/100`);
  lines.push(`- Animation speed: ${params.speed}/100`);
  lines.push(`- Distortion: ${params.liquid}/100`);

  if (SHOWS_MORPH_ROTATION.has(params.type)) {
    lines.push(`- Morph amount: ${params.morph}/100`);
    lines.push(`- Rotation: ${params.rotation}°`);
  }

  if (params.type === GEM_SMOKE_TYPE) {
    lines.push(`- Gem shape: ${labelFor(GEM_SHAPE_OPTIONS, params.gemShape)}`);
    lines.push(`- Gem inner/outer distortion: ${params.gemInnerDistortion} / ${params.gemOuterDistortion}`);
    lines.push(`- Gem inner/outer glow: ${params.gemInnerGlow} / ${params.gemOuterGlow}`);
    lines.push(`- Gem size: ${params.gemSize}, offset: ${params.gemOffset}, angle: ${params.gemAngle}°`);
    lines.push(`- Gem background color: ${params.gemColorBack.toUpperCase()}`);
    lines.push(`- Gem inner color: ${params.gemColorInner.toUpperCase()}`);
  }

  lines.push(`- Film grain: ${params.grain}/100, ${labelFor(GRAIN_BLEND_OPTIONS, params.grainBlend)} blend`);

  lines.push(
    params.artEnable
      ? `- Halftone/dither overlay: ${labelFor(ART_TYPE_OPTIONS, params.artType)} pattern, ${labelFor(ART_SHAPE_OPTIONS, params.artShape)} dots, size ${params.artSize}, ${params.artContrast}% contrast`
      : "- Halftone/dither overlay: off",
  );

  return lines.join("\n");
}

/**
 * Full brief for pasting into a coding AI (Claude Code, Cursor, v0, etc.) to
 * get an actual component built from the current shader's live settings.
 * The visual spec section is generated fresh from ShaderParams every call;
 * everything else is fixed instructional scaffolding — task framing,
 * implementation guidelines, open questions, integration steps — mirroring
 * how a well-written component-integration brief is structured, so the
 * result reads as a real task rather than a bare parameter dump.
 */
export function buildShaderPrompt(params: ShaderParams): string {
  return `You are given a task to build an animated gradient/shader background component matching the visual specification below.

## Visual specification
${buildVisualSpec(params)}

## Tech requirements
- React + TypeScript, Next.js-compatible.
- Styling: Tailwind CSS if the project already uses it, otherwise plain CSS/inline styles — match whatever the codebase already does.
- Implementation approach is your choice: a WebGL fragment shader (smoothest motion, GPU-driven), an animated CSS gradient with keyframes, or a <canvas> 2D loop are all acceptable — pick whichever best reproduces the palette and motion above.
- If the project has no TypeScript or Tailwind set up yet, set that up first and say why before writing the component.

## Implementation guidelines
1. Reproduce the palette and blend behavior above as closely as possible — do not substitute a generic gradient.
2. Animate continuously at the "Animation speed" given above; keep speed and colors easy to tweak later (props or exported constants), not hardcoded deep inside the render loop.
3. Match the described motion character (zoom/distortion${SHOWS_MORPH_ROTATION.has(params.type) ? "/rotation/morph" : ""}) rather than just cross-fading between colors.
4. Apply the grain/halftone post-processing described above if present.
5. Keep the component self-contained in its own file — no external image assets required.

## Questions to resolve before building
- What size/aspect ratio will this render at — full-page background, a card, a hero section?
- Does it need to react to pointer/mouse (parallax, drag-to-pan), or is it purely ambient?
- Should the palette/parameters above be hardcoded defaults, or exposed as props so the component is reusable with different values?
- Is there an existing similar effect elsewhere in this codebase whose file structure or conventions this should match?

## Steps to integrate
1. Create the component in the project's standard component folder (e.g. \`/components/ui\` if the project follows shadcn conventions).
2. Wire the palette and parameters above as its default configuration.
3. Mount it where the background is needed and confirm it renders smoothly with no layout shift.
4. If the site supports light/dark theming, verify the effect reads well in both.`;
}
