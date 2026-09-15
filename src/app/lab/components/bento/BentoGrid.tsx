"use client";

import type { EngineParams, ShaderEngine } from "../../useShaderEngine";
import { HeroCard } from "./HeroCard";
import { GenericCard } from "./GenericCard";
import { AppScreenTile } from "./AppScreenTile";
import { ProjectCard } from "./ProjectCard";
import { PerformanceCard } from "./PerformanceCard";
import { BadgeAvatar } from "./BadgeAvatar";

/**
 * Bento dashboard: six shader-backed tiles, all reading one shared paramsRef
 * so the control panel drives every one at once. Only HeroCard gets the real
 * engineRef (drag to pan, background upload, export capture) — the rest are
 * read-only facets of the same material, including PerformanceCard's bars
 * and BadgeAvatar's MatrixOrb dots, which both reveal a hidden ShaderSurface
 * as an alpha mask.
 */
export function BentoGrid({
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
  return (
    <div className="bento-grid">
      <HeroCard
        paramsRef={paramsRef}
        engineRef={engineRef}
        onPanChange={onPanChange}
        onRandomize={onRandomize}
      />
      <GenericCard paramsRef={paramsRef} />
      <AppScreenTile paramsRef={paramsRef} />
      <ProjectCard paramsRef={paramsRef} />
      <PerformanceCard paramsRef={paramsRef} />
      <BadgeAvatar paramsRef={paramsRef} />
    </div>
  );
}
