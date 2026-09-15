"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { CornerMasks } from "./corner-masks";

// Same value gooey-nav.tsx hardcodes for its pill segments — the page
// background (globals.css --background) the corner scoop reveals.
const PAGE_BG = "#fafaf8";
const CORNER_SIZE = 8;

interface ShaderOption {
  id: string;
  presetId: string;
  title: string;
  description: string;
}

const shaderOptions: ShaderOption[] = [
  {
    id: "smoke",
    presetId: "theme1",
    title: "Smoke shader",
    description: "Warm glow, drifting core",
  },
  {
    id: "dither",
    presetId: "theme2",
    title: "Dither Shader",
    description: "Halftone dot-matrix blend",
  },
  {
    id: "blurry",
    presetId: "theme3",
    title: "Blurry shader",
    description: "Soft pastel wash",
  },
];

export function ActivityDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [first, ...rest] = shaderOptions;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [isOpen]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "relative w-full max-w-md shadow-2xl overflow-hidden cursor-pointer select-none",
        "bg-white dark:bg-neutral-900",
        "shadow-xl shadow-black/3 dark:shadow-black/3",
        "transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
      )}
      onClick={() => setIsOpen(!isOpen)}
    >
      {/* First option doubles as the trigger row — no separate "3 Shaders" header.
          px-6 py-3 matches the nav pills' own padding (gooey-nav.tsx SIZES.md). */}
      <div className="flex items-center gap-4 px-6 py-3">
        <Link
          href={`/lab?preset=${first.presetId}`}
          onClick={(e) => {
            e.stopPropagation();
            setIsOpen(false);
          }}
          className="flex-1 min-w-0"
        >
          <h3 className="text-base font-semibold text-neutral-900 dark:text-white">{first.title}</h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate">{first.description}</p>
        </Link>
        <div className="flex h-8 w-8 items-center justify-center">
          <ChevronUp
            className={cn(
              "h-5 w-5 text-neutral-400 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
              isOpen ? "rotate-0" : "rotate-180",
            )}
          />
        </div>
      </div>

      {/* Remaining shaders, revealed on open */}
      <div
        className={cn(
          "grid",
          "transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-3">
            <div className="space-y-1">
              {rest.map((option, index) => (
                <Link
                  key={option.id}
                  href={`/lab?preset=${option.presetId}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex items-start gap-3 rounded-xl px-6 py-3",
                    "transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]",
                    "hover:bg-neutral-100 dark:hover:bg-neutral-800/50",
                    isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
                  )}
                  style={{
                    transitionDelay: isOpen ? `${index * 75}ms` : "0ms",
                  }}
                >
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-neutral-900 dark:text-white">{option.title}</h4>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 truncate">{option.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Same corner treatment as the nav pills instead of a rounded corner */}
      <CornerMasks fill={PAGE_BG} size={CORNER_SIZE} />
    </div>
  );
}
