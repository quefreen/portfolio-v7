"use client";

import { useEffect, useState } from "react";
import { LayoutGrid, X } from "lucide-react";
import { Container, Grid } from "./grid";

export function GridOverlay() {
  const [visible, setVisible] = useState(false);

  // Shift+G toggles the grid — skipped while typing in a form field so it
  // doesn't fire on a capital "G" typed into an input/textarea.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.shiftKey || e.key.toLowerCase() !== "g") return;
      // e.target isn't always an Element (can be `document` itself when
      // nothing on the page currently holds focus) — calling .closest()
      // on that throws "target?.closest is not a function" and silently
      // aborts the handler before setVisible ever runs.
      if (e.target instanceof Element && e.target.closest("input, textarea, [contenteditable='true']")) return;
      e.preventDefault();
      setVisible((v) => !v);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide grid overlay" : "Show grid overlay"}
        className="fixed bottom-4 right-4 z-50 flex h-10 items-center gap-1 mix-blend-difference px-2 text-white"
      >
        {visible ? <X size={16} /> : <LayoutGrid size={16} />}
        <span className="font-mono text-xs">shift+G</span>
      </button>

      {visible && (
        <div className="pointer-events-none fixed inset-0 z-40 h-screen">
          <Container className="h-full">
            <Grid className="h-full">
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  className="col-span-1 h-full border-x border-sky-300/10 bg-sky-300/15 max-md:[&:nth-child(n+5)]:hidden md:max-lg:[&:nth-child(n+9)]:hidden"
                />
              ))}
            </Grid>
          </Container>
        </div>
      )}
    </>
  );
}
