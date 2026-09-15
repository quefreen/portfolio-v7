import * as React from "react";

/**
 * Breakpoints (mobile-first, Tailwind defaults):
 *   base  <768px   — 4 cols,  16px gutter, 16px side margin
 *   md    ≥768px   — 8 cols,  24px gutter, 32px side margin
 *   lg    ≥1024px  — 12 cols, 24px gutter, 40px side margin
 * Container caps at 1344px and centers beyond that.
 * Every value here is a multiple of 4px (Tailwind's default spacing
 * scale already guarantees this for any integer step — avoid the
 * fractional steps like px-1.5/px-2.5/px-3.5).
 */
export const Container = React.forwardRef<
  HTMLDivElement,
  { children: React.ReactNode; className?: string }
>(function Container({ children, className = "" }, ref) {
  return (
    <div
      ref={ref}
      className={`mx-auto w-full max-w-desktop px-4 md:px-8 lg:px-10 ${className}`}
    >
      {children}
    </div>
  );
});

export function Grid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-gutter lg:grid-cols-12 ${className}`}
    >
      {children}
    </div>
  );
}
