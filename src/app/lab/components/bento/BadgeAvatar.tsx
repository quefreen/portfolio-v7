"use client";

import { memo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MatrixOrb, { MATRIX_ORB_LABELS, type MatrixOrbState } from "@/components/ui/matrix-orb";
import type { EngineParams } from "../../useShaderEngine";
import { ShaderSurface } from "./ShaderSurface";

const STATES: MatrixOrbState[] = ["idle", "listening", "thinking"];

// paramsRef is a stable ref and the only prop — memoizing skips re-render on
// every page-level state change (e.g. a color/preset edit), which this card never
// needed to react to anyway: its hidden ShaderSurface only exists to feed
// MatrixOrb a mask source and keeps animating via its own rAF loop
// regardless. The orb-cycling state below is untouched by this — memo only
// blocks re-renders forced by the parent, not this component's own setState.
function BadgeAvatarImpl({ paramsRef }: { paramsRef: React.RefObject<EngineParams> }) {
  const [state, setState] = useState<MatrixOrbState>("thinking");
  const shaderCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const cycle = (dir: 1 | -1) => {
    const index = STATES.indexOf(state);
    setState(STATES[(index + dir + STATES.length) % STATES.length]);
  };

  return (
    <div className="bento-item bento-weather" style={{ gridArea: "badge" }}>
      <div className="bento-orb-topbar">
        <button
          type="button"
          className="bento-orb-arrow"
          aria-label="Previous state"
          onClick={() => cycle(-1)}
        >
          <ChevronLeft size={16} />
        </button>
        <span className="bento-card-title">{MATRIX_ORB_LABELS[state]}</span>
        <button
          type="button"
          className="bento-orb-arrow"
          aria-label="Next state"
          onClick={() => cycle(1)}
        >
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="bento-orb-stage">
        <MatrixOrb state={state} size={360} dots={57} maskSource={shaderCanvasRef} showLabel={false} />
      </div>
      {/* Not shown directly — only mounted so the orb's dots can reveal its
          live canvas, same as the shader-backed cards around it. */}
      <div className="bento-orb-shader-source">
        <ShaderSurface paramsRef={paramsRef} grain={false} canvasRef={shaderCanvasRef} mirrorExternalStyle />
      </div>
    </div>
  );
}

export const BadgeAvatar = memo(BadgeAvatarImpl);
