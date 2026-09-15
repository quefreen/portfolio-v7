"use client";

import { useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { extractPalette, rgbToHex } from "../color";

type Marker = { x: number; y: number; hex: string };

export function PalettePicker({
  colorCount,
  onApply,
}: {
  colorCount: number;
  onApply: (colors: string[]) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [open, setOpen] = useState(false);
  const [markers, setMarkers] = useState<Marker[]>([]);
  const dragIndex = useRef<number | null>(null);

  function sampleAt(x: number, y: number): string {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return "#888888";
    const px = Math.min(canvas.width - 1, Math.max(0, Math.round(x * canvas.width)));
    const py = Math.min(canvas.height - 1, Math.max(0, Math.round(y * canvas.height)));
    const [r, g, b] = ctx.getImageData(px, py, 1, 1).data;
    return rgbToHex([r / 255, g / 255, b / 255]);
  }

  function loadFile(file: File) {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxDim = 800;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const palette = extractPalette(imageData, colorCount);
      const spread: Marker[] = palette.map((hex, i) => {
        const angle = (i / palette.length) * Math.PI * 2;
        return {
          x: 0.5 + Math.cos(angle) * 0.28,
          y: 0.5 + Math.sin(angle) * 0.28,
          hex,
        };
      });
      setMarkers(spread);
      setOpen(true);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  function updateMarker(i: number, x: number, y: number) {
    setMarkers((prev) => {
      const next = [...prev];
      next[i] = { x, y, hex: sampleAt(x, y) };
      return next;
    });
  }

  function onPointerDown(i: number, e: React.PointerEvent) {
    dragIndex.current = i;
    (e.target as Element).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (dragIndex.current === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    updateMarker(dragIndex.current, x, y);
  }
  function onPointerUp() {
    dragIndex.current = null;
  }

  function addMarker() {
    if (markers.length >= 8) return;
    setMarkers((prev) => [...prev, { x: 0.5, y: 0.5, hex: sampleAt(0.5, 0.5) }]);
  }
  function removeMarker() {
    setMarkers((prev) => (prev.length > 2 ? prev.slice(0, -1) : prev));
  }
  function done() {
    onApply(markers.map((m) => m.hex));
    setOpen(false);
  }

  return (
    <>
      <label
        className="upload-area"
        title="Click or Drag & Drop Image Here"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const file = e.dataTransfer.files?.[0];
          if (file) loadFile(file);
        }}
      >
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) loadFile(file);
          }}
        />
        <div className="upload-icon-badge">
          <ImagePlus size={16} />
        </div>
        <div className="upload-title">Upload Image</div>
        <div className="upload-desc">Extract colors from any image</div>
      </label>

      <div className={`modal-overlay${open ? " open" : ""}`} style={{ display: open ? "flex" : "none" }}>
        <div className="modal-box">
          <div className="modal-header">
            <div className="modal-header-text">
              <span className="modal-title">Extract Colors</span>
              <span className="modal-description">Drag markers to sample colors from your image</span>
            </div>
            <button type="button" className="modal-close" onClick={() => setOpen(false)}>
              <X size={16} />
            </button>
          </div>
          <div className="modal-body">
            <div
              className="picker-container"
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
            >
              <canvas className="cp-canvas" id="picker-canvas" ref={canvasRef} />
              {markers.map((m, i) => (
                <div
                  key={i}
                  className="picker-marker"
                  style={{
                    left: `${m.x * 100}%`,
                    top: `${m.y * 100}%`,
                    background: m.hex,
                  }}
                  onPointerDown={(e) => onPointerDown(i, e)}
                />
              ))}
            </div>
          </div>
          <div className="modal-footer">
            <div className="modal-footer-left">
              <button type="button" className="btn-mini" onClick={removeMarker}>
                − Color
              </button>
              <button type="button" className="btn-mini" onClick={addMarker}>
                + Color
              </button>
            </div>
            <button type="button" className="action-btn" onClick={done}>
              Done
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
