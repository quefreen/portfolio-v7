"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MatrixOrb, { MATRIX_ORB_LABELS, type MatrixOrbState } from "@/components/ui/matrix-orb";
import { useStaticMaskCanvas } from "./useStaticMaskCanvas";

const STATES: MatrixOrbState[] = ["idle", "listening", "thinking"];

/**
 * Decorative-only twin of BadgeAvatar (../BadgeAvatar.tsx). The prev/next
 * state cycling is real (local useState, no engine involved) — only the
 * orb's `maskSource` changes, from a live shader canvas to one drawn once
 * from a static /shaders image (see useStaticMaskCanvas).
 */
export function BadgeAvatarStatic({ image }: { image: string }) {
  const [state, setState] = useState<MatrixOrbState>("thinking");
  const maskCanvasRef = useStaticMaskCanvas(image);

  const cycle = (dir: 1 | -1) => {
    const index = STATES.indexOf(state);
    setState(STATES[(index + dir + STATES.length) % STATES.length]);
  };

  return (
    <div className="bento-item bento-weather h-full w-full">
      <div className="bento-orb-topbar">
        <button type="button" className="bento-orb-arrow" aria-label="Previous state" onClick={() => cycle(-1)}>
          <ChevronLeft size={16} />
        </button>
        <span className="bento-card-title">{MATRIX_ORB_LABELS[state]}</span>
        <button type="button" className="bento-orb-arrow" aria-label="Next state" onClick={() => cycle(1)}>
          <ChevronRight size={16} />
        </button>
      </div>
      <div className="bento-orb-stage">
        <MatrixOrb state={state} size={360} dots={57} maskSource={maskCanvasRef} showLabel={false} />
      </div>
    </div>
  );
}
