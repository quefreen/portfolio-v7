"use client";

import { useRef } from "react";
import { use3DStore } from "../../use3DStore";
import { SliderField } from "../Fields";
import FillRow from "./FillRow";

// Stage background — same fill pattern as daisy parts (solid / linear /
// radial), paint-stroke texture amount, plus the warm sun (masked by an
// alpha window).
export default function BackgroundFill() {
  const bgFill = use3DStore((s) => s.bgFill);
  const setBgFill = use3DStore((s) => s.setBgFill);
  const bgTexAmount = use3DStore((s) => s.bgTexAmount);
  const bgTexScale = use3DStore((s) => s.bgTexScale);
  const setBgTexAmount = use3DStore((s) => s.setBgTexAmount);
  const setBgTexScale = use3DStore((s) => s.setBgTexScale);
  const sunIntensity = use3DStore((s) => s.sunIntensity);
  const setSunIntensity = use3DStore((s) => s.setSunIntensity);
  const sunShadow = use3DStore((s) => s.sunShadow);
  const setSunShadow = use3DStore((s) => s.setSunShadow);
  const sunMask = use3DStore((s) => s.sunMask);
  const setSunMask = use3DStore((s) => s.setSunMask);
  const sunMaskScale = use3DStore((s) => s.sunMaskScale);
  const setSunMaskScale = use3DStore((s) => s.setSunMaskScale);
  const sunMaskOffsetX = use3DStore((s) => s.sunMaskOffsetX);
  const sunMaskOffsetY = use3DStore((s) => s.sunMaskOffsetY);
  const setSunMaskOffset = use3DStore((s) => s.setSunMaskOffset);
  const maskRef = useRef<HTMLInputElement>(null);

  const onMask = (f: File | undefined) => {
    if (f) setSunMask(URL.createObjectURL(f));
  };

  return (
    <>
      <FillRow
        label="Background"
        fill={bgFill}
        onType={(t) => setBgFill({ type: t === "none" ? "solid" : t })}
        onColor={(which, hex) => setBgFill({ [which]: hex })}
      />
      <SliderField label="Texture Amount" min={0} max={100} step={1} value={bgTexAmount} onChange={setBgTexAmount} />
      <SliderField label="Texture Scale" min={0.5} max={10} step={0.1} value={bgTexScale} onChange={setBgTexScale} />
      <SliderField label="Sunlight" min={0} max={100} step={1} value={sunIntensity} onChange={setSunIntensity} />
      <SliderField label="Sun Shadow" min={0} max={100} step={1} value={sunShadow} onChange={setSunShadow} />

      <div className="model-rotate-label">Sun Mask</div>
      <input
        ref={maskRef}
        type="file"
        accept="image/png,image/*"
        style={{ display: "none" }}
        onChange={(e) => onMask(e.target.files?.[0])}
      />
      <div className="mask-upload-row">
        <button type="button" className="action-btn action-btn--line" onClick={() => maskRef.current?.click()}>
          {sunMask ? "Replace mask…" : "Upload mask…"}
        </button>
        {sunMask && (
          <button type="button" className="action-btn action-btn--line" title="No mask (full sun)" onClick={() => setSunMask(null)}>
            ✕
          </button>
        )}
      </div>
      {sunMask && (
        <>
          <SliderField label="Mask Scale" min={2} max={100} step={1} value={sunMaskScale} onChange={setSunMaskScale} />
          <SliderField
            label="Mask Offset X"
            min={-100}
            max={100}
            step={1}
            value={sunMaskOffsetX}
            onChange={(v) => setSunMaskOffset(v, sunMaskOffsetY)}
          />
          <SliderField
            label="Mask Offset Y"
            min={-100}
            max={100}
            step={1}
            value={sunMaskOffsetY}
            onChange={(v) => setSunMaskOffset(sunMaskOffsetX, v)}
          />
        </>
      )}
    </>
  );
}
