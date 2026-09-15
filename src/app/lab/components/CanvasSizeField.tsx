"use client";

import { RectangleHorizontal, Square } from "lucide-react";

const PRESETS = [
  { w: 640, h: 360, title: "Landscape 16:9", icon: RectangleHorizontal },
  { w: 480, h: 480, title: "Square 1:1", icon: Square },
];

export function CanvasSizeField({
  width,
  height,
  onChange,
}: {
  width: number;
  height: number;
  onChange: (w: number, h: number) => void;
}) {
  return (
    <>
      <div className="section-title">
        Canvas
        <span className="canvas-size-hint">Min 100px</span>
      </div>
      <div className="canvas-size-row">
        <div className="canvas-size-field">
          <span className="canvas-size-label">W</span>
          <input
            type="number"
            value={width}
            min={100}
            max={3840}
            inputMode="numeric"
            placeholder="Width"
            onChange={(e) => onChange(Math.max(100, Number(e.target.value) || 100), height)}
          />
        </div>
        <div className="canvas-size-field">
          <span className="canvas-size-label">H</span>
          <input
            type="number"
            value={height}
            min={100}
            max={2160}
            inputMode="numeric"
            placeholder="Height"
            onChange={(e) => onChange(width, Math.max(100, Number(e.target.value) || 100))}
          />
        </div>
        <div className="canvas-size-presets">
          {PRESETS.map((p) => (
            <button
              key={p.title}
              type="button"
              className={`canvas-preset-btn${width === p.w && height === p.h ? " active" : ""}`}
              title={p.title}
              onClick={() => onChange(p.w, p.h)}
            >
              <p.icon size={14} />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
