"use client";

import { useState } from "react";
import { LayoutGrid, X } from "lucide-react";
import { Container, Grid } from "./grid";

export function GridOverlay() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide grid overlay" : "Show grid overlay"}
        className="fixed bottom-4 right-4 z-50 flex size-10 mix-blend-difference items-center justify-center text-white"
      >
        {visible ? <X size={22} /> : <LayoutGrid size={22} />}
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
