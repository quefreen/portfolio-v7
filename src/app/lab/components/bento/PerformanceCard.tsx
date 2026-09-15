"use client";

import { memo, useRef } from "react";
import { Check } from "lucide-react";
import Slider05 from "@/components/ui/slider-05";
import type { EngineParams } from "../../useShaderEngine";
import { ShaderSurface } from "./ShaderSurface";

// paramsRef is a stable ref and the only prop — memoizing skips re-render on
// every page-level state change (e.g. a color/preset edit), which this card never
// needed to react to anyway: its hidden ShaderSurface only exists to feed
// Slider05 a mask source and keeps animating via its own rAF loop regardless.
function PerformanceCardImpl({ paramsRef }: { paramsRef: React.RefObject<EngineParams> }) {
  const shaderCanvasRef = useRef<HTMLCanvasElement | null>(null);

  return (
    <div className="bento-item bento-perf" style={{ gridArea: "perf" }}>
      <div className="bento-perf-toprow">
        <span className="bento-status-pill">
          <span className="bento-status-dot">
            <Check size={9} strokeWidth={3} />
          </span>
          Optimized
        </span>
      </div>

      <h4 className="bento-card-title">Performance</h4>
      <p className="bento-card-desc">Frame budget holding steady across every shader preset.</p>

      <Slider05
        className="bento-perf-slider05"
        defaultValue={64}
        min={0}
        max={100}
        maskSource={shaderCanvasRef}
      />
      {/* Not shown directly — only mounted so the slider's bars can reveal
          its live canvas, same as the shader-backed cards around it. It's
          also (not by any special marking, just by being the one
          ShaderSurface on the page that isn't `mirrorExternalStyle`) the
          single real Gem Smoke instance every other tile mirrors — being
          hidden already makes it a free pick, since that style renders
          identically everywhere with no pan to lose by sharing one. */}
      <div className="bento-perf-shader-source">
        <ShaderSurface paramsRef={paramsRef} grain={false} canvasRef={shaderCanvasRef} />
      </div>
    </div>
  );
}

export const PerformanceCard = memo(PerformanceCardImpl);
