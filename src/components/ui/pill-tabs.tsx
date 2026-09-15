"use client";

import { Fragment } from "react";
import { cn } from "@/lib/utils";

export type PillTabsProps = {
  tabs: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

/**
 * Reuses the exact visual/interaction language of the Randomize / Copy
 * Prompt action bar (.bento-hero-actions/.bento-action-btn in
 * shaders.css): a white pill, a hairline divider between segments, and the
 * same background tint on hover. That pair is two stateless one-off
 * actions; this is a persistent toggle, so the active tab keeps that same
 * tint held (aria-selected="true"), not just on :hover.
 */
export function PillTabs({ tabs, value, onChange, className }: PillTabsProps) {
  return (
    <div role="tablist" className={cn("panel-tabs", className)}>
      {tabs.map((t, i) => (
        <Fragment key={t.value}>
          <button
            type="button"
            role="tab"
            className="bento-action-btn"
            aria-selected={t.value === value}
            onClick={() => onChange(t.value)}
          >
            {t.label}
          </button>
          {i < tabs.length - 1 && <span className="bento-action-divider" aria-hidden="true" />}
        </Fragment>
      ))}
    </div>
  );
}
