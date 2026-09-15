"use client";

import { useState } from "react";
import { Boxes, Check, ClipboardCopy, Layers, Palette, RefreshCw, Sparkles } from "lucide-react";
import { buildShaderPrompt } from "../../build-prompt";
import type { EngineParams, ShaderEngine } from "../../useShaderEngine";
import { useDragPan } from "../../useDragPan";
import { ShaderSurface } from "./ShaderSurface";

const STACK_ICONS = [Palette, Layers, Boxes, Sparkles];

export function HeroCard({
  paramsRef,
  engineRef,
  onPanChange,
  onRandomize,
}: {
  paramsRef: React.RefObject<EngineParams>;
  engineRef: React.RefObject<ShaderEngine | null>;
  onPanChange: (x: number, y: number) => void;
  onRandomize: () => void;
}) {
  const { elRef, hud } = useDragPan(paramsRef, onPanChange);
  const [copied, setCopied] = useState(false);

  // Reads paramsRef.current at click time, not through props — every color/
  // slider/style value the user has actually dialed in right now, so the
  // prompt always matches what's on screen instead of some fixed template.
  function copyPrompt() {
    const prompt = buildShaderPrompt(paramsRef.current);
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="bento-item bento-hero-wrap" style={{ gridArea: "hero" }}>
      <div className="bento-hero-panel" ref={elRef}>
        <ShaderSurface paramsRef={paramsRef} engineRef={engineRef} mirrorExternalStyle />

        {/* Reads live panX/panY while dragging — useDragPan already tracked
            this, it just wasn't wired into any bento tile after the redesign. */}
        <div className={`pan-hud${hud ? " visible" : ""}`}>
          {hud ? `${hud.x.toFixed(3)}, ${hud.y.toFixed(3)}` : ""}
        </div>

        <div className="bento-overlay bento-overlay--hero">
          <div className="bento-hero-top">
            <ul className="bento-icon-stack" aria-hidden="true">
              {STACK_ICONS.map((Icon, i) => (
                <li key={i} className="bento-icon-stack-item">
                  <Icon size={14} />
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="bento-hero-actions">
          <button type="button" className="bento-action-btn group" onClick={onRandomize}>
            <RefreshCw size={16} className="bento-action-icon bento-action-icon--spin" />
            Randomize
          </button>
          <span className="bento-action-divider" aria-hidden="true" />
          <button type="button" className="bento-action-btn group" onClick={copyPrompt}>
            {copied ? (
              <Check size={16} className="bento-action-icon" />
            ) : (
              <ClipboardCopy size={16} className="bento-action-icon bento-action-icon--lift" />
            )}
            {copied ? "Copied!" : "Copy Prompt"}
          </button>
        </div>
      </div>
    </div>
  );
}
