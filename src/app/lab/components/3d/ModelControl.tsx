"use client";

import { useRef } from "react";
import { use3DStore } from "../../use3DStore";
import { SliderField } from "../Fields";

const STEP = Math.PI / 12; // 15° per rotate click

// Transforms the daisy model (center / scale / offset / rotate) and uploads a
// .glb to run the effect on — same fields/buttons as the rest of the panel.
export default function ModelControl() {
  const model = use3DStore((s) => s.model);
  const setModelScale = use3DStore((s) => s.setModelScale);
  const nudgeRot = use3DStore((s) => s.nudgeRot);
  const setModelOffset = use3DStore((s) => s.setModelOffset);
  const centerModel = use3DStore((s) => s.centerModel);
  const setModelUrl = use3DStore((s) => s.setModelUrl);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    setModelUrl(url, f.name);
  };

  return (
    <>
      <button type="button" className="action-btn action-btn--line" onClick={centerModel}>
        Center model
      </button>

      <SliderField label="Scale" min={0.1} max={4} step={0.05} value={model.scale} onChange={setModelScale} />
      <SliderField
        label="Offset X"
        min={-2}
        max={2}
        step={0.02}
        value={model.offsetX}
        onChange={(v) => setModelOffset(v, model.offsetY)}
      />
      <SliderField
        label="Offset Y"
        min={-2}
        max={2}
        step={0.02}
        value={model.offsetY}
        onChange={(v) => setModelOffset(model.offsetX, v)}
      />

      <div className="model-rotate-label">Rotate</div>
      <div className="model-rotate">
        <button type="button" className="model-rotate-btn up" title="Tilt up" onClick={() => nudgeRot(-STEP, 0)}>
          ▲
        </button>
        <button type="button" className="model-rotate-btn left" title="Rotate left" onClick={() => nudgeRot(0, -STEP)}>
          ◀
        </button>
        <button type="button" className="model-rotate-btn center" title="Reset rotation" onClick={centerModel}>
          ■
        </button>
        <button type="button" className="model-rotate-btn right" title="Rotate right" onClick={() => nudgeRot(0, STEP)}>
          ▶
        </button>
        <button type="button" className="model-rotate-btn down" title="Tilt down" onClick={() => nudgeRot(STEP, 0)}>
          ▼
        </button>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept=".glb,.gltf,model/gltf-binary"
        style={{ display: "none" }}
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      <button type="button" className="action-btn action-btn--line" onClick={() => fileRef.current?.click()}>
        {model.name ? `↑ ${model.name}` : "Upload .glb…"}
      </button>
      {model.url && (
        <button type="button" className="link-reset" onClick={() => setModelUrl(null, null)}>
          Use default model
        </button>
      )}
    </>
  );
}
