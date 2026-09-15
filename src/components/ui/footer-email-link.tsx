"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

const EMAIL = "quefreen.almeida@gmail.com";

/**
 * Footer's "email" item can't be a real anchor — there's no on-page
 * section for it to jump to — so it copies to clipboard instead, same as
 * the nav's CopyEmailButton, just styled to match the footer's plain-text
 * link list (no pill background) instead of the nav's white pill.
 */
export function FooterEmailLink({
  className = "text-[16px] leading-6",
  restColor = "rgba(250,250,248,0.6)",
  hoverColor = "#fafaf8",
}: {
  className?: string;
  /** Text color when idle (not copied). @default "rgba(250,250,248,0.6)" — 60% background */
  restColor?: string;
  /** Text color on hover (not copied). @default "#fafaf8" — full background */
  hoverColor?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Clipboard API unavailable — the label still swaps as feedback.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.94, transition: { type: "spring", stiffness: 500, damping: 18 } }}
      animate={{ color: copied ? "#FF3E02" : restColor }}
      whileHover={copied ? undefined : { color: hoverColor }}
      transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
      className={cn("relative inline-grid text-left", className)}
    >
      {/* Reserves the width of the wider word so the row doesn't reflow mid-swap. */}
      <span className="invisible col-start-1 row-start-1">Copied</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "copied" : "email"}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ type: "spring", stiffness: 520, damping: 26 }}
          className="col-start-1 row-start-1"
        >
          {copied ? "Copied" : "email"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
