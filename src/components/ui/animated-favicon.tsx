"use client";

import { useEffect } from "react";

const FRAME_COUNT = 10;
const FRAME_MS = 100; // 50% faster than fav.gif's own 200ms per-frame
const FRAMES = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/fav/frame-${String(i + 1).padStart(2, "0")}.jpg`,
);

/**
 * Browsers only ever render an animated gif favicon's first frame — no
 * Chrome/Firefox/Safari actually plays it in the tab. This fakes the
 * animation by swapping the <link rel="icon"> through the gif's own frames
 * (exported as individual jpgs) on the same interval the gif used.
 *
 * Mutating .href on one persistent <link> looks like it's just toggling
 * between two frames — browsers dedupe/cache the tab icon by the <link>
 * node, not by href, so an in-place href change doesn't reliably force a
 * repaint. Inserting a brand new <link> each tick (and removing the
 * previous one only after the new one's image has actually loaded, so
 * there's never a frame where no icon is set) does.
 */
export function AnimatedFavicon() {
  useEffect(() => {
    let frame = 0;
    let prev: HTMLLinkElement | null = document.querySelector("link[rel='icon']");

    const id = window.setInterval(() => {
      frame = (frame + 1) % FRAMES.length;
      const next = document.createElement("link");
      next.rel = "icon";
      next.href = FRAMES[frame];
      next.onload = () => {
        prev?.remove();
        prev = next;
      };
      document.head.appendChild(next);
    }, FRAME_MS);

    return () => window.clearInterval(id);
  }, []);

  return null;
}
