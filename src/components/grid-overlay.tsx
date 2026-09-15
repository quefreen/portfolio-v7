"use client";

import { useState } from "react";
import { Container, Grid } from "./grid";

export function GridOverlay() {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="fixed bottom-4 right-4 z-50 rounded-full bg-foreground px-4 py-2 text-p text-background"
      >
        grid
      </button>

      {visible && (
        <div className="pointer-events-none fixed inset-0 z-40 h-screen">
          <Container className="h-full">
            <Grid className="h-full">
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  className="col-span-1 h-full bg-red-400/15 max-md:[&:nth-child(n+5)]:hidden md:max-lg:[&:nth-child(n+9)]:hidden"
                />
              ))}
            </Grid>
          </Container>
        </div>
      )}
    </>
  );
}
