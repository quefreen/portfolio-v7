"use client";

import { Geist, Geist_Mono } from "next/font/google";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import {
  Box,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Download,
  Image as ImageIcon,
  Palette as PaletteIcon,
  Sparkles,
  Shapes,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import "./shaders.css";

import {
  ALGORITHM_OPTIONS,
  ART_SHAPE_OPTIONS,
  ART_TYPE_OPTIONS,
  GEM_SHAPE_OPTIONS,
  GEM_SMOKE_TYPE,
  GRAIN_BLEND_OPTIONS,
  SLIDERS,
} from "./controls-config";
import { SHADER_PRESETS, type ShaderParams } from "./presets";
import type { EngineParams, ShaderEngine } from "./useShaderEngine";
import { BentoGrid } from "./components/bento/BentoGrid";
import { ColorList } from "./components/ColorList";
import { ExportSection } from "./components/ExportSection";
import {
  ColorPillField,
  Section,
  SelectField,
  SliderField,
  ToggleField,
} from "./components/Fields";
import { ThreeStage3D } from "./components/3d/ThreeStage3D";
import ModelControl from "./components/3d/ModelControl";
import ModelColors from "./components/3d/ModelColors";
import BackgroundFill from "./components/3d/BackgroundFill";
import Effect3DControls from "./components/3d/Effect3DControls";
import { PillTabs } from "@/components/ui/pill-tabs";
import { Palette, ramp } from "@/components/ui/palette";

const PANEL_TABS = [
  { value: "components", label: "Interface" },
  { value: "3d", label: "3D" },
];

// Purely decorative — shown in the collapsed sidebar rail (see .panel-rail
// in shaders.css) as a stand-in for each <Section> title while the real
// panel content is faded out. One entry per Section actually rendered
// below, in the same order, so hovering to expand reveals the section the
// icon sat in front of.
const COMPONENTS_RAIL_ICONS: { title: string; Icon: LucideIcon }[] = [
  { title: "Colors", Icon: PaletteIcon },
  { title: "Shape & Motion", Icon: Shapes },
  { title: "Post-Processing", Icon: Sparkles },
  { title: "Halftone", Icon: CircleDot },
  { title: "Export", Icon: Download },
];
const THREED_RAIL_ICONS: { title: string; Icon: LucideIcon }[] = [
  { title: "Model", Icon: Box },
  { title: "Daisy Colors", Icon: PaletteIcon },
  { title: "Background", Icon: ImageIcon },
  { title: "Painted Shader", Icon: Wand2 },
];

const RENDER_STYLES = ALGORITHM_OPTIONS.flatMap((g) => g.options);

// One default palette per render style so switching styles actually looks
// distinct instead of just recoloring whatever was already picked — every
// style except Ink Bloom (type 9), which keeps its own colors untouched.
const DEFAULT_COLORS_BY_TYPE: Record<number, string[]> = {
  10: ["#5CE1E6", "#38A3A5", "#22577A", "#1B263B"], // Liquid Pools
  11: ["#FB7C47", "#E1B8FF", "#0883F7", "#FF4FA3"], // Core Glow
  12: ["#F2E9FF", "#DCB8FF", "#295EFF", "#FF666E"], // Liquid Depth
  14: ["#B4F8C8", "#4DCCBD", "#1B998B", "#2D3047"], // Gem Smoke
};

// Each render style maps panX/panY through its own UV math, so a pan value
// tuned for one style can land way off-frame on another (e.g. Liquid Depth
// needed a ~200px manual drag to bring the effect back into view after
// switching styles left Ink Bloom's own panX/panY in place). Note this is
// NOT the same as each style's own SHADER_PRESETS entry (theme1/2/3) — those
// presets pair their pan with their own zoom/rotation/morph, which cycling
// through styles here deliberately leaves untouched, so the centered pan at
// whatever zoom/rotation happens to be active differs from the preset's.
// Values below for 11/12 were live-measured via the drag HUD; 9 still comes
// from theme3 since nothing's flagged it as wrong. No entry for Liquid Pools
// (10): no existing preset uses it, so there's no known-good value without
// live-tuning it the same way.
const DEFAULT_PAN_BY_TYPE: Record<number, [number, number]> = {
  9: [1.256, 0.502], // Ink Bloom (theme3's own value; unconfirmed via HUD)
  11: [-1.411, 0.64], // Core Glow (theme1's own value; unconfirmed via HUD)
  12: [-0.135, 0.53], // Liquid Depth (measured via drag HUD)
};

// Same problem as pan, but for motion: Animation Speed/Distortion carry
// over from whatever style was showing before, and some styles only read
// time through a very small noise term (Core Glow in particular) — at a
// low inherited speed the motion is technically still running but so
// slow it reads as a frozen image. Sourced from each type's own
// SHADER_PRESETS entry (theme1/2/3), the same known-good values as
// DEFAULT_PAN_BY_TYPE above. No entry for Liquid Pools (10): same reason
// as the pan map — no existing preset to source a value from.
const DEFAULT_MOTION_BY_TYPE: Record<number, { speed: number; liquid: number }> = {
  9: { speed: 8, liquid: 25 }, // Ink Bloom (theme3)
  11: { speed: 25, liquid: 25 }, // Core Glow (theme1)
  12: { speed: 70, liquid: 100 }, // Liquid Depth (theme2)
};

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

const SHOWS_MORPH_ROTATION = new Set([11, 12]);

function clonePreset(id: string): ShaderParams {
  const preset = SHADER_PRESETS.find((p) => p.id === id) ?? SHADER_PRESETS[0];
  return JSON.parse(JSON.stringify(preset.params));
}

export default function ShadersPage() {
  return (
    <Suspense fallback={null}>
      <ShadersPageInner />
    </Suspense>
  );
}

function ShadersPageInner() {
  const searchParams = useSearchParams();
  // Ink Bloom ("theme3") is the default first look — not SHADER_PRESETS[0]
  // (Shader 1/Core Glow), which stays first in the list only for display order.
  const [params, setParams] = useState<ShaderParams>(() => clonePreset("theme3"));
  const canvasWidth = 640;
  const canvasHeight = 360;
  const [panelTab, setPanelTab] = useState<"components" | "3d">("components");

  const engineRef = useRef<ShaderEngine | null>(null);
  const paramsRef = useRef<EngineParams>({ ...params, canvasWidth, canvasHeight });

  // Mirror the latest params onto the ref the imperative render loop reads —
  // must happen post-render (not during render) per react-hooks/refs.
  useEffect(() => {
    paramsRef.current = { ...params, canvasWidth, canvasHeight };
  }, [params, canvasWidth, canvasHeight]);

  function update<K extends keyof ShaderParams>(key: K, value: ShaderParams[K]) {
    setParams((prev) => ({ ...prev, [key]: value }));
  }

  // Turning Halftone on always starts from the same known-good look
  // (Square dots, size 1, 30% contrast) rather than whatever artSize/
  // artShape/artContrast happened to be left over from a previous preset —
  // turning it off just flips the flag, no reset needed there.
  function toggleHalftone(enabled: boolean) {
    if (enabled) {
      setParams((prev) => ({ ...prev, artEnable: true, artSize: 1, artShape: 0, artContrast: 30 }));
    } else {
      update("artEnable", false);
    }
  }

  function selectPreset(id: string) {
    setParams(clonePreset(id));
  }

  useEffect(() => {
    // Deep-link from the nav's shader dropdown, e.g. /lab?preset=theme2.
    // useSearchParams() (not window.location.search read once on mount) is
    // what makes this fire again on a same-route client-side Link nav —
    // clicking another dropdown option while already on /lab doesn't
    // remount this component, so a mount-only effect would never see it.
    const requested = searchParams.get("preset");
    if (requested && SHADER_PRESETS.some((p) => p.id === requested)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      selectPreset(requested);
    }
  }, [searchParams]);

  function cycleRenderStyle(dir: 1 | -1) {
    const idx = RENDER_STYLES.findIndex((o) => Number(o.value) === params.type);
    const from = idx === -1 ? 0 : idx;
    const next = Number(RENDER_STYLES[(from + dir + RENDER_STYLES.length) % RENDER_STYLES.length].value);
    const enteringGemSmoke = next === GEM_SMOKE_TYPE && params.type !== GEM_SMOKE_TYPE;
    const nextColors = DEFAULT_COLORS_BY_TYPE[next];
    const nextPan = DEFAULT_PAN_BY_TYPE[next];
    const nextMotion = DEFAULT_MOTION_BY_TYPE[next];
    setParams((prev) => ({
      ...prev,
      type: next,
      // Ink Bloom (9) has no entry here on purpose — switching into or out
      // of it never touches colors, only the other styles get their own
      // default palette applied.
      ...(nextColors ? { colors: nextColors } : {}),
      // Each style reads panX/panY through its own UV math — carrying over
      // whatever the previous style left behind can push the effect
      // off-frame (see DEFAULT_PAN_BY_TYPE above).
      ...(nextPan ? { panX: nextPan[0], panY: nextPan[1] } : {}),
      // A low inherited Animation Speed/Distortion can make a style that's
      // otherwise animating just look frozen (see DEFAULT_MOTION_BY_TYPE
      // above — Core Glow in particular only reads time through a small
      // noise term, so a low speed reads as fully static).
      ...(nextMotion ? { speed: nextMotion.speed, liquid: nextMotion.liquid } : {}),
      // The daisy image reads panX/panY as its own offset (ShaderSurface) —
      // whatever pan the previous style left behind would otherwise show up
      // as an off-center/oddly-cropped image the moment Gem Smoke turns on.
      ...(enteringGemSmoke ? { panX: 0, panY: 0 } : {}),
    }));
  }

  // Randomizes the render style, the palette, and whether/how Halftone is
  // on — Levels/Sharpness stay in a tasteful 40–60 band rather than going
  // fully random, since the extremes of that range look broken.
  function randomizePreset() {
    // Never land on the effect that's already showing.
    const otherStyles = RENDER_STYLES.filter((o) => Number(o.value) !== params.type);
    const pool = otherStyles.length > 0 ? otherStyles : RENDER_STYLES;
    const type = Number(pool[Math.floor(Math.random() * pool.length)].value);
    const artEnable = Math.random() < 0.5;
    const artType = Number(ART_TYPE_OPTIONS[Math.floor(Math.random() * ART_TYPE_OPTIONS.length)].value);
    const enteringGemSmoke = type === GEM_SMOKE_TYPE && params.type !== GEM_SMOKE_TYPE;
    const nextPan = DEFAULT_PAN_BY_TYPE[type];
    const nextMotion = DEFAULT_MOTION_BY_TYPE[type];

    setParams((prev) => ({
      ...prev,
      type,
      colors: ramp(prev.colors.length),
      blendBias: Math.round(40 + Math.random() * 20),
      blendSharp: Math.round(40 + Math.random() * 20),
      artEnable,
      artType,
      // Same reasoning as cycleRenderStyle — a pan tuned for the previous
      // style can land off-frame on the one randomize just picked.
      ...(nextPan ? { panX: nextPan[0], panY: nextPan[1] } : {}),
      // Same reasoning as cycleRenderStyle — a low inherited speed can make
      // the style randomize just picked look frozen.
      ...(nextMotion ? { speed: nextMotion.speed, liquid: nextMotion.liquid } : {}),
      // Same reasoning as cycleRenderStyle — center the daisy image whenever
      // randomize happens to land on Gem Smoke.
      ...(enteringGemSmoke ? { panX: 0, panY: 0 } : {}),
      // Same known-good defaults toggleHalftone applies when switching it on
      // by hand — only the dither type varies per randomize.
      ...(artEnable ? { artSize: 1, artShape: 0, artContrast: 30 } : {}),
    }));
  }

  const showMorphRotation = SHOWS_MORPH_ROTATION.has(params.type);
  const showGemSmokeControls = params.type === GEM_SMOKE_TYPE;
  const currentRenderStyle =
    RENDER_STYLES.find((o) => Number(o.value) === params.type) ?? RENDER_STYLES[0];

  // h-full, not h-screen — this now sits inside the shared layout's flex-1
  // area below the persistent Nav, which already accounts for Nav's own
  // height; h-screen here would add a second Nav-height's worth of extra
  // space and force a scrollbar.
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div
        className={`shaders-app ${geist.variable} ${geistMono.variable}`}
        data-theme="light"
        style={{ flex: "1 1 auto", minHeight: 0 }}
      >
        <div className="layout">
        <div className="content-area">
          {panelTab === "3d" ? (
            <ThreeStage3D />
          ) : (
            <BentoGrid
              paramsRef={paramsRef}
              onPanChange={(x, y) => setParams((p) => ({ ...p, panX: x, panY: y }))}
              engineRef={engineRef}
              onRandomize={randomizePreset}
            />
          )}
        </div>

        <div
          className="panel-wrapper"
          style={{
            // Drives the collapsed height in shaders.css (.panel-wrapper's
            // height: calc(...)) so the rail hugs however many icons the
            // current tab actually has (4 on 3D, 5 on Components) instead
            // of a fixed guess.
            ["--rail-icon-count" as string]:
              panelTab === "3d" ? THREED_RAIL_ICONS.length : COMPONENTS_RAIL_ICONS.length,
          }}
        >
          {/* Collapsed-state stand-in (desktop only, see the width>768px
              block in shaders.css) — hidden once the wrapper is hovered and
              the real .panel below fades in and the wrapper widens over the
              grid. Purely visual: no state here, nothing routed through it. */}
          <div className="panel-rail" aria-hidden="true">
            {(panelTab === "3d" ? THREED_RAIL_ICONS : COMPONENTS_RAIL_ICONS).map(({ title, Icon }) => (
              <span key={title} className="panel-rail-icon" title={title}>
                <Icon size={17} />
              </span>
            ))}
          </div>

          <div className="panel">
            <PillTabs
              tabs={PANEL_TABS}
              value={panelTab}
              onChange={(v) => setPanelTab(v as "components" | "3d")}
              className="mb-4"
            />

            {panelTab === "components" && (
              <div className="effect-browser">
                <button
                  type="button"
                  className="effect-browser-arrow"
                  aria-label="Previous effect"
                  onClick={() => cycleRenderStyle(-1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="effect-browser-label">{currentRenderStyle.label}</span>
                <button
                  type="button"
                  className="effect-browser-arrow"
                  aria-label="Next effect"
                  onClick={() => cycleRenderStyle(1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}

            {panelTab === "3d" && (
              <>
                <Section title="Model" defaultOpen>
                  <ModelControl />
                </Section>
                <Section title="Daisy Colors" defaultOpen>
                  <ModelColors />
                </Section>
                <Section title="Background" defaultOpen>
                  <BackgroundFill />
                </Section>
                <Section title="Painted Shader" defaultOpen>
                  <Effect3DControls />
                </Section>
              </>
            )}

            {panelTab === "components" && (
              <>
            <Section title="Colors" defaultOpen>
              <ColorList colors={params.colors} onChange={(colors) => update("colors", colors)} />

              <Palette
                count={4}
                corner={14}
                morph={50}
                colors={params.colors}
                onChange={(colors) => update("colors", colors)}
                showSwatches={false}
              />

              <div id="blend-group">
                <SliderField
                  label={SLIDERS["blend-bias"].label}
                  min={SLIDERS["blend-bias"].min}
                  max={SLIDERS["blend-bias"].max}
                  step={SLIDERS["blend-bias"].step}
                  value={params.blendBias}
                  onChange={(v) => update("blendBias", v)}
                />
                <SliderField
                  label={SLIDERS["blend-sharp"].label}
                  min={SLIDERS["blend-sharp"].min}
                  max={SLIDERS["blend-sharp"].max}
                  step={SLIDERS["blend-sharp"].step}
                  value={params.blendSharp}
                  onChange={(v) => update("blendSharp", v)}
                />
              </div>
            </Section>

            <Section title="Shape & Motion">
              <SliderField
                label={SLIDERS.zoom.label}
                min={SLIDERS.zoom.min}
                max={SLIDERS.zoom.max}
                step={SLIDERS.zoom.step}
                value={params.zoom}
                onChange={(v) => update("zoom", v)}
              />
              <SliderField
                label={SLIDERS.speed.label}
                min={SLIDERS.speed.min}
                max={SLIDERS.speed.max}
                step={SLIDERS.speed.step}
                value={params.speed}
                onChange={(v) => update("speed", v)}
              />
              <SliderField
                label={SLIDERS.liquid.label}
                min={SLIDERS.liquid.min}
                max={SLIDERS.liquid.max}
                step={SLIDERS.liquid.step}
                value={params.liquid}
                onChange={(v) => update("liquid", v)}
              />

              {showMorphRotation && (
                <div id="wrapper-context-sliders" style={{ display: "flex" }}>
                  <SliderField
                    label={SLIDERS.morph.label}
                    min={SLIDERS.morph.min}
                    max={SLIDERS.morph.max}
                    step={SLIDERS.morph.step}
                    value={params.morph}
                    onChange={(v) => update("morph", v)}
                  />
                  <SliderField
                    label={SLIDERS.rotation.label}
                    min={SLIDERS.rotation.min}
                    max={SLIDERS.rotation.max}
                    step={SLIDERS.rotation.step}
                    value={params.rotation}
                    onChange={(v) => update("rotation", v)}
                    format={(v) => `${v}°`}
                  />
                </div>
              )}

              {showGemSmokeControls && (
                <div id="wrapper-gem-smoke-sliders" style={{ display: "flex", flexDirection: "column" }}>
                  <SelectField
                    label="Shape"
                    value={params.gemShape}
                    onChange={(v) => update("gemShape", v)}
                    options={GEM_SHAPE_OPTIONS}
                  />
                  <SliderField
                    label={SLIDERS["gem-inner-distortion"].label}
                    min={SLIDERS["gem-inner-distortion"].min}
                    max={SLIDERS["gem-inner-distortion"].max}
                    step={SLIDERS["gem-inner-distortion"].step}
                    value={params.gemInnerDistortion}
                    onChange={(v) => update("gemInnerDistortion", v)}
                  />
                  <SliderField
                    label={SLIDERS["gem-outer-distortion"].label}
                    min={SLIDERS["gem-outer-distortion"].min}
                    max={SLIDERS["gem-outer-distortion"].max}
                    step={SLIDERS["gem-outer-distortion"].step}
                    value={params.gemOuterDistortion}
                    onChange={(v) => update("gemOuterDistortion", v)}
                  />
                  <SliderField
                    label={SLIDERS["gem-inner-glow"].label}
                    min={SLIDERS["gem-inner-glow"].min}
                    max={SLIDERS["gem-inner-glow"].max}
                    step={SLIDERS["gem-inner-glow"].step}
                    value={params.gemInnerGlow}
                    onChange={(v) => update("gemInnerGlow", v)}
                  />
                  <SliderField
                    label={SLIDERS["gem-outer-glow"].label}
                    min={SLIDERS["gem-outer-glow"].min}
                    max={SLIDERS["gem-outer-glow"].max}
                    step={SLIDERS["gem-outer-glow"].step}
                    value={params.gemOuterGlow}
                    onChange={(v) => update("gemOuterGlow", v)}
                  />
                  <SliderField
                    label={SLIDERS["gem-size"].label}
                    min={SLIDERS["gem-size"].min}
                    max={SLIDERS["gem-size"].max}
                    step={SLIDERS["gem-size"].step}
                    value={params.gemSize}
                    onChange={(v) => update("gemSize", v)}
                  />
                  <SliderField
                    label={SLIDERS["gem-offset"].label}
                    min={SLIDERS["gem-offset"].min}
                    max={SLIDERS["gem-offset"].max}
                    step={SLIDERS["gem-offset"].step}
                    value={params.gemOffset}
                    onChange={(v) => update("gemOffset", v)}
                  />
                  <SliderField
                    label={SLIDERS["gem-angle"].label}
                    min={SLIDERS["gem-angle"].min}
                    max={SLIDERS["gem-angle"].max}
                    step={SLIDERS["gem-angle"].step}
                    value={params.gemAngle}
                    onChange={(v) => update("gemAngle", v)}
                    format={(v) => `${v}°`}
                  />
                  <ColorPillField
                    label="Back Color"
                    value={params.gemColorBack}
                    onChange={(v) => update("gemColorBack", v)}
                  />
                  <ColorPillField
                    label="Inner Color"
                    value={params.gemColorInner}
                    onChange={(v) => update("gemColorInner", v)}
                  />
                </div>
              )}
            </Section>

            <Section title="Post-Processing">
              <SliderField
                label={SLIDERS.grain.label}
                min={SLIDERS.grain.min}
                max={SLIDERS.grain.max}
                step={SLIDERS.grain.step}
                value={params.grain}
                onChange={(v) => update("grain", v)}
              />
              <SelectField
                label="Grain Blend"
                value={params.grainBlend}
                onChange={(v) => update("grainBlend", v)}
                options={GRAIN_BLEND_OPTIONS}
              />
            </Section>

            <Section title="Halftone">
              <ToggleField
                label="Enable Halftone"
                checked={params.artEnable}
                onChange={toggleHalftone}
              />
              {params.artEnable && (
                <>
                  <SelectField
                    label="Dither Type"
                    value={String(params.artType)}
                    onChange={(v) => update("artType", Number(v))}
                    options={ART_TYPE_OPTIONS}
                  />
                  <SliderField
                    label={SLIDERS["art-size"].label}
                    min={SLIDERS["art-size"].min}
                    max={SLIDERS["art-size"].max}
                    step={SLIDERS["art-size"].step}
                    value={params.artSize}
                    onChange={(v) => update("artSize", v)}
                  />
                  <SelectField
                    label="Dither Shape"
                    value={String(params.artShape)}
                    onChange={(v) => update("artShape", Number(v))}
                    options={ART_SHAPE_OPTIONS}
                  />
                  <SliderField
                    label={SLIDERS["art-contrast"].label}
                    min={SLIDERS["art-contrast"].min}
                    max={SLIDERS["art-contrast"].max}
                    step={SLIDERS["art-contrast"].step}
                    value={params.artContrast}
                    onChange={(v) => update("artContrast", v)}
                  />
                </>
              )}
            </Section>

            <div className="divider" />
            <ExportSection
              params={{ ...params, canvasWidth, canvasHeight }}
              engineRef={engineRef}
            />
              </>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
