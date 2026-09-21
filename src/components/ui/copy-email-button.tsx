"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { CornerMasks } from "./corner-masks";

const EMAIL = "quefreen.almeida@gmail.com";

/**
 * Stands apart from the nav's other groups on purpose — this doesn't
 * navigate anywhere, it copies the email to the clipboard, so it shouldn't
 * read as one more destination in the same row of links. Matches the
 * gooey-nav rest-state pill (white bg, corner masks) without pulling in the
 * whole multi-item sliding-neck machinery for a single standalone button.
 */
export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Clipboard API unavailable (older browser, insecure context) — the
      // button still gives visual feedback, just doesn't actually copy.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      // The press itself stays springy (a physical squish) — background/text
      // color used to be driven by Framer's animate/whileHover instead of
      // plain classes, but that inline-style color animation silently never
      // applied here (button rendered with no `style` attribute at all,
      // falling back to the default inherited near-black text on a
      // transparent bg — an invisible pill with unreadable text, unlike
      // every other nav item, which gets its bg-white from a static
      // Tailwind class, not JS). Plain classes + transition-colors below
      // are what GooeyNav's own pills rely on, and don't have that failure
      // mode.
      whileTap={{ scale: 0.94, transition: { type: "spring", stiffness: 500, damping: 18 } }}
      // font-medium — matches GooeyNav's NavLabel (gooey-nav.tsx), which
      // applies it to every other item in this row (cases/AI Lab/about/in).
      // This button doesn't go through NavLabel (it stands apart from the
      // gooey-nav machinery on purpose), so it needs it stated explicitly.
      className={cn(
        "relative flex items-center gap-2 overflow-hidden px-6 py-3 text-[16px] font-medium leading-6 transition-colors duration-[400ms]",
        copied ? "bg-[#171717] text-white" : "bg-white text-muted hover:bg-[#F4F4F9] hover:text-foreground",
      )}
    >
      <span className="relative inline-grid">
        {/* Reserves the width of the wider word so the pill doesn't resize mid-swap. */}
        <span className="invisible col-start-1 row-start-1">copied</span>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={copied ? "copied" : "email"}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ type: "spring", stiffness: 520, damping: 26 }}
            className="col-start-1 row-start-1"
          >
            {copied ? "copied" : "email"}
          </motion.span>
        </AnimatePresence>
      </span>
      <CornerMasks fill="#fafaf8" size={8} />
    </motion.button>
  );
}
