"use client";

import { useState } from "react";
import { Code2, Download } from "lucide-react";
import { buildStandaloneHtml } from "../export-html";
import type { EngineParams, ShaderEngine } from "../useShaderEngine";

// Standard filenames for every shader download across the panel — quefreen's
// own name in place of a generic "shader.jpg" default, since these are
// portfolio-piece downloads, not anonymous exports.
const FRAME_FILENAME = "shader_quefreen.jpg";
const CODE_FILENAME = "shader_quefreen.html";

export function ExportSection({
  params,
  engineRef,
}: {
  params: EngineParams;
  engineRef: React.RefObject<ShaderEngine | null>;
}) {
  const [status, setStatus] = useState<string | null>(null);

  // canvasWidth/canvasHeight are fixed at 640×360 (page.tsx) — scale 3 always
  // lands exactly on 1920×1080, so there's nothing left to pick.
  async function downloadFrame() {
    setStatus("Rendering…");
    const blob = await engineRef.current?.captureFrame(3);
    if (!blob) {
      setStatus("Failed to capture frame");
      return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = FRAME_FILENAME;
    a.click();
    URL.revokeObjectURL(url);
    setStatus(null);
  }

  // Downloads the standalone HTML straight away — no preview/copy modal in
  // between, same one-click behavior as Download Frame above.
  function exportCode() {
    const code = buildStandaloneHtml(params);
    const blob = new Blob([code], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = CODE_FILENAME;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      {status && (
        <p role="status" style={{ fontSize: "var(--fs-sm)", color: "var(--text-dim)", marginBottom: 8 }}>
          {status}
        </p>
      )}
      <button type="button" className="action-btn" onClick={downloadFrame}>
        <Download size={15} />
        Download Frame
      </button>
      <button type="button" className="action-btn action-btn--stacked" onClick={exportCode}>
        <Code2 size={15} />
        Export Code
      </button>
    </>
  );
}
