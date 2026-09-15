"use client";

import { memo, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, MessageSquare, Users } from "lucide-react";
import { CornerMasks } from "@/components/ui/corner-masks";
import { AvatarGroup, AvatarGroupTooltip } from "@/components/animate-ui/components/animate/avatar-group";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { EngineParams } from "../../useShaderEngine";
import { ShaderSurface } from "./ShaderSurface";
import { topCornerScoopClipPath } from "./topCornerScoopClipPath";

const AVATAR_CLASS = "size-[26px] border-2 border-[var(--gray-2)] text-[10px] font-semibold text-[var(--text-dim)]";

const AVATARS = [
  { fallback: "MC", tooltip: "Maria Costa" },
  { fallback: "TM", tooltip: "Tomás Melo" },
  { fallback: "JP", tooltip: "João Paiva" },
];

// paramsRef is a stable ref and the only prop — memoizing skips re-render on
// every page-level state change (e.g. the hero drag); the ShaderSurface
// inside keeps animating regardless, since it reads paramsRef.current
// imperatively rather than through React props.
function ProjectCardImpl({ paramsRef }: { paramsRef: React.RefObject<EngineParams> }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [bodyClipPath, setBodyClipPath] = useState<string | null>(null);

  // The body sits above the shader (peek) at a lower z-index, both full
  // width — cutting real holes at its top corners (not CornerMasks' usual
  // solid-color overpaint, which can't reveal a moving shader) is what lets
  // a sliver of the shader show through behind it. Measured in real pixels,
  // like ticketNotch.ts, since clip-path: path() needs absolute units.
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      // offsetWidth/offsetHeight (border-box) — entry.contentRect excludes
      // this element's own padding, which made the clipped rect ~2×padding
      // smaller than the actual box clip-path draws against.
      const { offsetWidth: width, offsetHeight: height } = el;
      if (width > 0 && height > 0) {
        setBodyClipPath(topCornerScoopClipPath(width, height));
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bento-item bento-card bento-project" style={{ gridArea: "project" }}>
      {/* Full-height shader behind the body (see .bento-project-peek /
          .bento-project-body in shaders.css) — the body's own top-corner
          clip-path is what reveals a sliver of it, not this element's size. */}
      <div className="bento-project-peek">
        <ShaderSurface paramsRef={paramsRef} panOffset={{ x: 0.4, y: -0.3 }} mirrorExternalStyle />
      </div>

      <div
        ref={bodyRef}
        className="bento-card-body bento-project-body"
        style={{ clipPath: bodyClipPath ?? undefined }}
      >
        <div className="bento-project-toprow">
          <span className="bento-status-pill">
            <span className="bento-status-dot">
              <Check size={9} strokeWidth={3} />
            </span>
            In progress
          </span>
          <AvatarGroup className="h-[26px] -space-x-[9px]" aria-label="5 people">
            {[
              ...AVATARS.map((avatar) => (
                <Avatar key={avatar.fallback} className={cn(AVATAR_CLASS, "bg-[var(--gray-4)]")}>
                  <AvatarFallback className="bg-transparent text-[inherit]">{avatar.fallback}</AvatarFallback>
                  <AvatarGroupTooltip>{avatar.tooltip}</AvatarGroupTooltip>
                </Avatar>
              )),
              <Avatar key="more" className={cn(AVATAR_CLASS, "bg-[var(--gray-3)]")}>
                <AvatarFallback className="bg-transparent text-[inherit]">+2</AvatarFallback>
              </Avatar>,
            ]}
          </AvatarGroup>
        </div>

        <h4 className="bento-card-title">Design refresh</h4>
        <p className="bento-card-desc">A tighter visual system for the next product release.</p>

        <div className="bento-tag-row">
          <span className="bento-tag">
            <Clock size={13} />
            Updated 2h ago
          </span>
          <span className="bento-tag">
            <Users size={13} />
            Product team
          </span>
        </div>

        <div className="bento-card-footer">
          <span className="bento-card-footer-label">
            <MessageSquare size={14} style={{ marginRight: 6, verticalAlign: -2 }} />
            3 new comments
          </span>
          <button type="button" className="bento-cta bento-cta--sm">
            Open
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <CornerMasks fill="var(--bg-color)" corners={["lt", "rt"]} />
    </div>
  );
}

export const ProjectCard = memo(ProjectCardImpl);
