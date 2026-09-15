"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { SelectGroup, SelectOption } from "../controls-config";

/**
 * Collapsible top-level section — same disclosure interaction as the
 * "Advanced" sub-panel inside ASCII Matrix, just styled bigger for a
 * section header. Each instance owns its own open/closed state (not an
 * exclusive accordion), so `defaultOpen` only decides the initial state.
 */
export function Section({
  title,
  defaultOpen = false,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="section-disclosure">
      <button
        type="button"
        className="section-disclosure-header"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{title}</span>
        <ChevronRight
          size={14}
          className="section-disclosure-arrow"
          style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .15s" }}
        />
      </button>
      <div className={`section-disclosure-body${open ? " open" : ""}`}>
        <div className="section-disclosure-inner">{children}</div>
      </div>
    </div>
  );
}

export function SliderField({
  label,
  min,
  max,
  step,
  value,
  onChange,
  format,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}) {
  const progress = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider-field">
      {/* Label + value sit above the track now, not inside it — a long
          label (e.g. "Animation Speed") used to sit on top of the fill/
          thumb, competing with them for the same cramped strip and making
          the track harder to read and drag precisely. */}
      <div className="slider-field-head">
        <label>{label}</label>
        <span className="val-text">{format ? format(value) : value}</span>
      </div>
      <div
        className="control-group control-group--slider"
        style={{ ["--progress" as string]: progress }}
      >
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  groups,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options?: SelectOption[];
  groups?: SelectGroup[];
}) {
  return (
    <div className="control-group control-group--select">
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options?.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
        {groups?.map((g) => (
          <optgroup key={g.group} label={g.group}>
            {g.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </div>
  );
}

export function ToggleField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="control-group control-group--toggle">
      <label>{label}</label>
      <label className="toggle">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="toggle-track">
          <span className="toggle-thumb" />
        </span>
      </label>
    </div>
  );
}

export function SegmentField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  options: string[];
}) {
  return (
    <div className="control-group control-group--segment">
      <label>{label}</label>
      <div className="sg-control" role="tablist">
        <div
          className="sg-glider"
          style={{
            left: `${(value / options.length) * 100}%`,
            width: `${100 / options.length}%`,
          }}
        />
        {options.map((opt, i) => (
          <button
            key={opt}
            type="button"
            role="tab"
            className="sg-btn"
            aria-selected={i === value}
            onClick={() => onChange(i)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ColorPillField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="control-group control-group--color-pill">
      <label>{label}</label>
      <div className="color-pill">
        <label className="color-swatch" style={{ background: value }}>
          <input
            type="color"
            className="color-picker-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </label>
        <input
          type="text"
          className="hex-input"
          value={value.toUpperCase()}
          maxLength={7}
          onChange={(e) => {
            let v = e.target.value.trim();
            if (!v.startsWith("#")) v = `#${v}`;
            if (/^#[0-9A-F]{6}$/i.test(v)) onChange(v);
          }}
        />
      </div>
    </div>
  );
}
