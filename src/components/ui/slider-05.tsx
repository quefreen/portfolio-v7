"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react";
import NumberFlow from "@number-flow/react";
import { cn } from "@/lib/utils";

interface Slider05Props {
  min?: number;
  max?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  className?: string;
  /**
   * Optional live canvas (e.g. a WebGL shader) to reveal through the bars
   * instead of filling them with a flat color. The whole source image is
   * sampled once per frame and the bars act as an alpha mask over it — see
   * ShaderSurface's own hidden-canvas pattern for the same technique.
   */
  maskSource?: React.RefObject<HTMLCanvasElement | null>;
}

const GAP = 3; // px, matches the old `gap-0.75` (0.75 * 4px)
const BOTTOM_INSET = 16; // px, matches the old `pb-4`

export default function Slider05({
  min = 0,
  max = 100,
  defaultValue = 50,
  onChange,
  className,
  maskSource,
}: Slider05Props) {
  const [value, setValue] = useState(defaultValue);
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tooltipCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(400);

  const mouseX = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { damping: 20, stiffness: 300 });

  const numBars = 44; // Adjusted to match the visual density of the screenshot
  const padding = 16;

  useEffect(() => {
    if (!containerRef.current) return;
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const isActive = isHovering || isDragging;
  const progress = (value - min) / (max - min);
  const isActiveRef = useRef(isActive);
  const progressRef = useRef(progress);
  useEffect(() => {
    isActiveRef.current = isActive;
    progressRef.current = progress;
  }, [isActive, progress]);

  const calculateValue = (x: number, width: number) => {
    const innerWidth = width - padding * 2;
    const pct = Math.max(0, Math.min(1, (x - padding) / innerWidth));
    return Math.round(min + pct * (max - min));
  };

  const getX = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return 0;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    return Math.max(0, Math.min(rect.width, clientX - rect.left));
  };

  const handleUpdate = (e: React.MouseEvent | React.TouchEvent, shouldUpdateValue = false) => {
    const x = getX(e);
    mouseX.set(x);

    if (containerRef.current) {
      const newValue = calculateValue(x, containerRef.current.offsetWidth);
      setHoverValue(newValue);
      if (shouldUpdateValue || isDragging) {
        if (newValue !== value) {
          setValue(newValue);
          onChange?.(newValue);
        }
      }
    }
  };

  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    handleUpdate(e, true);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  const tooltipLeft = useTransform(smoothMouseX, [0, containerWidth], ["0%", "100%"]);

  // Single canvas bar-chart: computes each bar's target height analytically
  // (same physics the old per-bar motion.div used) and eases toward it every
  // frame, then paints an alpha mask of the bars and reveals `maskSource`
  // (the live shader canvas) through it via destination-in — so the bars
  // read as windows onto the same material the surrounding cards show,
  // instead of a flat foreground color.
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;

    let accent = "rgb(37 99 235)";
    const readAccent = () => {
      const v = getComputedStyle(container).color.trim();
      if (v) accent = v;
    };
    readAccent();

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");

    const heights = new Float32Array(numBars).fill(50);

    const resize = () => {
      w = container.clientWidth;
      h = container.clientHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      maskCanvas.width = canvas.width;
      maskCanvas.height = canvas.height;
      maskCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const active = isActiveRef.current;
      const progress = progressRef.current;
      const mx = smoothMouseX.get();
      const innerWidth = w - padding * 2;
      const barGapTotal = GAP * (numBars - 1);
      const barWidth = Math.max(1, (w - barGapTotal) / numBars);
      const bottomY = h - BOTTOM_INSET;
      const ease = 1 - Math.exp(-dt * 17);

      const source = maskSource?.current;
      const masking = !!(source && maskCtx && source.width > 0 && source.height > 0);
      const paintCtx = masking ? maskCtx! : ctx;
      paintCtx.clearRect(0, 0, w, h);

      for (let i = 0; i < numBars; i++) {
        const barProgress = i / (numBars - 1);
        const isFilled = barProgress <= progress;

        const normalHeight = 50;
        const hoverBaseHeight = 50;
        const dipHeight = 20;
        let target = normalHeight;

        if (active) {
          const barX = padding + barProgress * innerWidth;
          const distance = Math.abs(mx - barX);
          const maxDistance = 140;
          target = hoverBaseHeight;
          if (distance < maxDistance) {
            const relDist = distance / maxDistance;
            const dip = (Math.cos(relDist * Math.PI) + 1) / 2;
            target = hoverBaseHeight - dip * (hoverBaseHeight - dipHeight);
          }
          if (isFilled) {
            const activeRangeProgress = barProgress / Math.max(progress, 0.01);
            const activeArc = Math.sin(activeRangeProgress * Math.PI) * 6;
            target += activeArc;
          }
        }

        heights[i] += (target - heights[i]) * ease;
        const height = Math.max(0, heights[i]);

        const x = i * (barWidth + GAP);
        const radius = barWidth / 2;
        const y = bottomY - height;

        paintCtx.globalAlpha = isFilled ? 1 : 0.15;
        paintCtx.fillStyle = masking ? "#fff" : accent;
        paintCtx.beginPath();
        if (typeof paintCtx.roundRect === "function") {
          paintCtx.roundRect(x, y, barWidth, height, radius);
        } else {
          paintCtx.rect(x, y, barWidth, height);
        }
        paintCtx.fill();
        paintCtx.globalAlpha = 1;
      }

      if (masking) {
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(source!, 0, 0, w, h);
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(maskCanvas, 0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
      }

      // Tooltip background: the actual live shader, cropped to the pill's own
      // size — not a flat sampled tint — same material the bars reveal.
      const tCanvas = tooltipCanvasRef.current;
      if (tCanvas && source && source.width > 0 && source.height > 0) {
        const tw = tCanvas.clientWidth;
        const th = tCanvas.clientHeight;
        if (tw > 0 && th > 0) {
          const pxW = Math.max(1, Math.round(tw * dpr));
          const pxH = Math.max(1, Math.round(th * dpr));
          if (tCanvas.width !== pxW || tCanvas.height !== pxH) {
            tCanvas.width = pxW;
            tCanvas.height = pxH;
          }
          const tctx = tCanvas.getContext("2d");
          if (tctx) {
            tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            tctx.clearRect(0, 0, tw, th);
            tctx.drawImage(source, 0, 0, tw, th);
          }
        }
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const themeObserver = new MutationObserver(readAccent);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [maskSource, numBars, padding, smoothMouseX]);

  return (
    <div className={cn("group relative flex flex-col items-center w-full max-w-sm mx-auto py-12", className)}>
      {/* Tooltip — the pill's own background is the live shader (cropped to
          its size each frame), not a flat color, same material the bars
          reveal. A dark scrim behind the digits keeps them legible over it. */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -55, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            transition={{ type: "spring", damping: 15, stiffness: 400 }}
            className="absolute z-20 rounded-xl overflow-hidden pointer-events-none w-fit text-center"
            style={{
              left: tooltipLeft,
              translateX: "-50%",
            }}
          >
            <canvas ref={tooltipCanvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
            <div className="relative z-10 flex items-center justify-center px-3 py-1 text-xl font-semibold text-white bg-black/20">
              <NumberFlow value={hoverValue ?? value} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        ref={containerRef}
        className={cn(
          "relative flex h-21 items-end w-full bg-white rounded-xl cursor-pointer select-none touch-none transition-all duration-300 ease-out overflow-hidden pb-4",
        )}
        onMouseMove={(e) => handleUpdate(e)}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => {
          setIsHovering(false);
          setHoverValue(null);
        }}
        onMouseDown={handleMouseDown}
        onTouchMove={(e) => handleUpdate(e)}
        onTouchStart={handleMouseDown}
      >
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
      </div>
    </div>
  );
}

/**
 * The amount itself, one column per digit. A changed digit rolls to its new
 * value instead of cutting, so dragging the slider reads as a counter running
 * up or down. No dependency and no layout shift: every column is one character
 * wide with tabular figures, and reduced motion drops the roll, not the value.
 */
export function AmountReadout({
  value,
  prefix = "$",
  suffix,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: React.ReactNode;
  className?: string;
}) {
  const digits = String(Math.max(0, Math.round(value))).split("");

  return (
    <span
      className={cn("inline-flex items-baseline font-semibold tabular-nums text-foreground", className)}
      role="status"
      aria-label={`${prefix}${Math.max(0, Math.round(value))}`}
    >
      {prefix && <span aria-hidden="true">{prefix}</span>}
      {digits.map((digit, index) => (
        <RollingDigit
          key={`${digits.length - index}`}
          digit={Number(digit)}
        />
      ))}
      {suffix}
    </span>
  );
}

function RollingDigit({ digit }: { digit: number }) {
  return (
    <span aria-hidden="true" className="relative inline-block h-[1em] w-[0.62em] overflow-hidden leading-none">
      <span
        className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translateY(-${digit}em)` }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((candidate) => (
          <span key={candidate} className="flex h-[1em] items-center justify-center">
            {candidate}
          </span>
        ))}
      </span>
    </span>
  );
}
