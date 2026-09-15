"use client";

import { useRef, useState } from "react";
import { Shuffle, X } from "lucide-react";
import { randomColor } from "../color";

export function ColorList({
  colors,
  onChange,
}: {
  colors: string[];
  onChange: (colors: string[]) => void;
}) {
  const dragIndex = useRef<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  function setColor(i: number, hex: string) {
    const next = [...colors];
    next[i] = hex;
    onChange(next);
  }
  function removeColor(i: number) {
    if (colors.length <= 2) return;
    onChange(colors.filter((_, idx) => idx !== i));
  }
  function addColor() {
    if (colors.length >= 8) return;
    onChange([...colors, randomColor()]);
  }
  function shuffleColors() {
    const next = [...colors];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    onChange(next);
  }
  function reorder(from: number, to: number) {
    if (from === to) return;
    const next = [...colors];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  }

  return (
    <>
      <div className="color-grid">
        {colors.map((hex, i) => (
          <div
            key={i}
            className={`color-swatch-lg${dragOver === i ? " drag-over" : ""}`}
            title={`Color ${i + 1} — drag to reorder`}
            draggable
            onDragStart={() => {
              dragIndex.current = i;
            }}
            onDragEnd={() => {
              dragIndex.current = null;
              setDragOver(null);
            }}
            onDragOver={(e) => {
              e.preventDefault();
              if (dragIndex.current !== null && dragIndex.current !== i) setDragOver(i);
            }}
            onDragLeave={() => setDragOver(null)}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex.current !== null) reorder(dragIndex.current, i);
              setDragOver(null);
            }}
          >
            <label className="color-swatch-lg-fill" style={{ background: hex }}>
              <input
                type="color"
                value={hex}
                onChange={(e) => setColor(i, e.target.value)}
                aria-label={`Color ${i + 1}`}
              />
            </label>
            <button
              type="button"
              className="color-swatch-remove"
              disabled={colors.length <= 2}
              onClick={() => removeColor(i)}
              aria-label={`Remove color ${i + 1}`}
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
      <div className="color-actions-row">
        <button type="button" className="btn-line" id="btn-add-color" onClick={addColor}>
          + Add Color
        </button>
        <button
          type="button"
          className="btn-line btn-icon-sq"
          title="Shuffle color order"
          onClick={shuffleColors}
        >
          <Shuffle size={15} />
        </button>
      </div>
    </>
  );
}
