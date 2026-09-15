"use client";

import { memo, useEffect, useRef, useState } from "react";
import type { EngineParams } from "../../useShaderEngine";
import { ShaderSurface } from "./ShaderSurface";
import { verticalTicketClipPath } from "./ticketNotch";

// paramsRef is a stable ref (created once in ShadersPageInner, never
// reassigned) and it's the only prop — memoizing means this card skips
// re-rendering on every page-level state change (e.g. the hero drag), while
// its own ShaderSurface keeps animating every frame regardless, since that
// reads paramsRef.current imperatively, not through React props.
function GenericCardImpl({ paramsRef }: { paramsRef: React.RefObject<EngineParams> }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [clipPath, setClipPath] = useState<string | null>(null);

  // Ticket-notch shape needs real pixel dimensions (not %) so the two notch
  // circles stay circular regardless of this card's own aspect ratio — same
  // ResizeObserver pattern useShaderEngine.ts uses for the canvas backing
  // store, for the same reason.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) {
        setClipPath(`path('${verticalTicketClipPath(width, height)}')`);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="bento-item bento-generic"
      style={{ gridArea: "card", clipPath: clipPath ?? undefined }}
    >
      <div className="bento-generic-content">
        <h4 className="bento-generic-title">Creativity, systemized</h4>
        <p className="bento-generic-desc">
          Raw ideas turn into shipped products once they&apos;re given real structure to grow inside.
        </p>
      </div>
      <div className="bento-generic-shader">
        <ShaderSurface paramsRef={paramsRef} panOffset={{ x: 0.6, y: -0.2 }} mirrorExternalStyle />
      </div>
    </div>
  );
}

export const GenericCard = memo(GenericCardImpl);
