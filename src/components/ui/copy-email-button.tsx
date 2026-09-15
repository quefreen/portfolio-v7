"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
      // The press itself stays springy (a physical squish); the color/bg
      // settle below uses the signature curve instead, and staggers —
      // background leads, text color follows a beat later — instead of
      // both properties arriving in lockstep.
      whileTap={{ scale: 0.94, transition: { type: "spring", stiffness: 500, damping: 18 } }}
      whileHover={copied ? undefined : { backgroundColor: "#F4F4F9", color: "#171717" }}
      animate={{
        backgroundColor: copied ? "#171717" : "#ffffff",
        color: copied ? "#ffffff" : "#6f6f6f",
      }}
      transition={{
        backgroundColor: { duration: 0.4, ease: [0.76, 0, 0.24, 1] },
        color: { duration: 0.4, ease: [0.76, 0, 0.24, 1], delay: 0.06 },
      }}
      // font-medium — matches GooeyNav's NavLabel (gooey-nav.tsx), which
      // applies it to every other item in this row (cases/AI Lab/about/in).
      // This button doesn't go through NavLabel (it stands apart from the
      // gooey-nav machinery on purpose), so it needs it stated explicitly.
      className="relative flex items-center gap-2 overflow-hidden px-6 py-3 text-[16px] font-medium leading-6"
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
