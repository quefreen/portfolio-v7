"use client";

import {
  useEffect,
  useId,
  useState,
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import { CornerMasks } from "./corner-masks";

// Default corner-mask fill: the main page background (globals.css
// --background) — the mask "scoops" a segment's corner by painting this
// color over it, so the cut reads as whatever's behind showing through
// rather than a rounded edge. A nav sitting on a different backdrop (the
// dark footer, say) needs to override this via the cornerFill prop.
const PAGE_BG = "#fafaf8";
const CORNER_SIZE = 8;

// the duration picker's spring, damped so nothing overshoots
const SPRING = { type: "spring", stiffness: 200, damping: 28, mass: 1 } as const;

// the neck has thinned to nothing by the time the gap is this far open
const NECK_BREAK = 0.22;

// nominal viewBox height; the svg stretches to whatever the tile actually is
const NECK_H = 100;

const FADE_IN = "transition-colors duration-[400ms]";
const FADE_OUT = "transition-colors duration-0";

// Fixed palette (see globals.css) — this nav never follows the OS theme,
// so no dark: variant here. One used to exist and made the hover paint
// near-black (#262626) under prefers-color-scheme: dark, on top of text
// that was already near-black from --foreground, making the whole pill
// unreadable for anyone with system dark mode on.
const DEFAULT_REST_BG = "bg-white";
const HOVER_BG = "hover:bg-[#F4F4F9]";
const BAR_TEXT = "text-[#F4F4F9]";

const SIZES = {
  xs: {
    label: "gap-1 px-2 py-1.5 text-[11px] leading-4 [&_svg]:size-[11px]",
    separation: 14,
  },
  sm: {
    label: "gap-1.5 px-3.5 py-2 text-xs leading-4 [&_svg]:size-3",
    separation: 16,
  },
  md: {
    label: "gap-2 px-6 py-3 text-[16px] leading-6 [&_svg]:size-3.5",
    separation: 20,
  },
  lg: {
    label: "gap-2.5 px-6 py-3 text-base leading-6 [&_svg]:size-4",
    separation: 24,
  },
} as const;

export type GooeyNavSize = keyof typeof SIZES;

type NavItem = {
  label: string;
  href?: string;
  icon?: ReactNode;
  labelClassName?: string;
  /** Passed straight through to the underlying `<Link>` — for hrefs that leave the site. */
  target?: string;
  rel?: string;
  /** Passed straight through to the underlying `<Link>` — makes the link download the file instead of navigating. */
  download?: boolean | string;
};

export type GooeyNavItem = string | NavItem;

const toItem = (item: GooeyNavItem): NavItem =>
  typeof item === "string" ? { label: item } : item;

export type GooeyNavProps = Omit<ComponentProps<"nav">, "onChange"> & {
  items: GooeyNavItem[];
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  size?: GooeyNavSize;
  activeColor?: string;
  activeLabelColor?: string;
  separation?: number;
  orientation?: "horizontal" | "vertical";
  cornerFill?: string;
  restClassName?: string;
  hoverClassName?: string;
  restTextClassName?: string;
  itemClassName?: string;
};

// two concave curves pinching toward the middle, drawn in the gap the tiles leave
function neckPath(gap: number, span: number) {
  // a NaN or negative span would otherwise emit a path full of NaN coordinates
  if (!Number.isFinite(gap) || !Number.isFinite(span) || gap <= 0 || span <= 0) {
    return "";
  }
  const waist = NECK_H * (1 - gap / (span * NECK_BREAK));
  if (waist <= 0) return "";
  const start = span - gap;
  const mid = start + gap / 2;
  return `M${start} 0 Q${mid} ${NECK_H - waist} ${span} 0 L${span} ${NECK_H} Q${mid} ${waist} ${start} ${NECK_H} Z`;
}

// same shape as neckPath, x/y swapped — the neck sits above/below a tile
// instead of beside it, so it pinches vertically instead of horizontally
function neckPathVertical(gap: number, span: number) {
  if (!Number.isFinite(gap) || !Number.isFinite(span) || gap <= 0 || span <= 0) {
    return "";
  }
  const waist = NECK_H * (1 - gap / (span * NECK_BREAK));
  if (waist <= 0) return "";
  const start = span - gap;
  const mid = start + gap / 2;
  return `M0 ${start} Q${NECK_H - waist} ${mid} 0 ${span} L${NECK_H} ${span} Q${waist} ${mid} ${NECK_H} ${start} Z`;
}

type SegmentProps = {
  gap: number;
  span: number;
  hasSeam: boolean;
  leftFill: string;
  rightFill: string;
  reduced: boolean;
  orientation: "horizontal" | "vertical";
  cornerFill: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

function Segment({
  gap,
  span,
  hasSeam,
  leftFill,
  rightFill,
  reduced,
  orientation,
  cornerFill,
  className,
  style,
  children,
}: SegmentProps) {
  const margin = useSpring(gap, SPRING);
  const gradientId = `gooey-neck-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    if (reduced) margin.jump(gap);
    else margin.set(gap);
  }, [gap, margin, reduced]);

  const isVertical = orientation === "vertical";
  const d = useTransform(margin, (g) =>
    isVertical ? neckPathVertical(g, span) : neckPath(g, span),
  );

  return (
    <motion.li
      data-slot="gooey-nav-segment"
      className={cn("relative", className)}
      style={isVertical ? { ...style, marginTop: margin } : { ...style, marginLeft: margin }}
    >
      {hasSeam &&
        (isVertical ? (
          <svg
            aria-hidden
            height={span}
            viewBox={`0 0 ${NECK_H} ${span}`}
            preserveAspectRatio="none"
            className={cn("pointer-events-none absolute bottom-full left-0 w-full", BAR_TEXT)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={leftFill} />
                <stop offset="1" stopColor={rightFill} />
              </linearGradient>
            </defs>
            <motion.path d={d} fill={`url(#${gradientId})`} />
          </svg>
        ) : (
          <svg
            aria-hidden
            width={span}
            viewBox={`0 0 ${span} ${NECK_H}`}
            preserveAspectRatio="none"
            className={cn("pointer-events-none absolute top-0 right-full h-full", BAR_TEXT)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" x2="1">
                <stop offset="0" stopColor={leftFill} />
                <stop offset="1" stopColor={rightFill} />
              </linearGradient>
            </defs>
            <motion.path d={d} fill={`url(#${gradientId})`} />
          </svg>
        ))}
      {children}
      {/* Same corner treatment as every other card/image in folio
          (corner-masks.tsx) instead of a rounded corner. */}
      <CornerMasks fill={cornerFill} size={CORNER_SIZE} />
    </motion.li>
  );
}

type NavLabelProps = NavItem & {
  isActive: boolean;
  size: GooeyNavSize;
  activeLabelColor: string;
  restTextClassName: string;
  itemClassName?: string;
  onSelect: () => void;
};

function NavLabel({
  label,
  href,
  icon,
  labelClassName,
  isActive,
  size,
  activeLabelColor,
  restTextClassName,
  itemClassName,
  onSelect,
  target,
  rel,
  download,
}: NavLabelProps) {
  const props = {
    "data-slot": "gooey-nav-item",
    "data-active": isActive,
    "aria-current": isActive ? (href ? "page" : true) : undefined,
    className: cn(
      "flex cursor-pointer items-center whitespace-nowrap font-medium [&_svg]:shrink-0",
      isActive ? FADE_IN : FADE_OUT,
      SIZES[size].label,
      !isActive && restTextClassName,
      itemClassName,
      labelClassName,
    ),
    style: isActive ? { color: activeLabelColor } : undefined,
    onClick: onSelect,
    target,
    rel,
    download,
  } as const;

  return href ? (
    <Link href={href} {...props}>
      {label}
      {icon}
    </Link>
  ) : (
    <button type="button" {...props}>
      {label}
      {icon}
    </button>
  );
}

export function GooeyNav({
  items,
  value,
  defaultValue = 0,
  onChange,
  size = "md",
  activeColor = "#FC4C01",
  activeLabelColor = "#ffffff",
  separation,
  orientation = "horizontal",
  cornerFill = PAGE_BG,
  restClassName = DEFAULT_REST_BG,
  hoverClassName = HOVER_BG,
  restTextClassName = "text-muted hover:text-foreground",
  itemClassName,
  className,
  ...props
}: GooeyNavProps) {
  const pathname = usePathname();
  const reduced = useReducedMotion() ?? false;

  const routeIndex = items.findIndex((item) => toItem(item).href === pathname);
  const [uncontrolled, setUncontrolled] = useState(() =>
    routeIndex === -1 ? defaultValue : routeIndex,
  );
  const [seenRoute, setSeenRoute] = useState(routeIndex);

  // in render, not an effect: an effect here cascades renders
  if (routeIndex !== seenRoute) {
    setSeenRoute(routeIndex);
    if (routeIndex !== -1 && value === undefined) setUncontrolled(routeIndex);
  }

  const active = value ?? uncontrolled;
  const span = separation ?? SIZES[size].separation;

  const open = (seam: number) =>
    seam === 0 ||
    seam === items.length ||
    seam - 1 === active ||
    seam === active;

  const fill = (i: number) => (i === active ? activeColor : "currentColor");

  return (
    <nav
      data-slot="gooey-nav"
      className={cn("inline-block", className)}
      {...props}
    >
      <ul className={cn("flex", orientation === "vertical" ? "flex-col items-start" : "items-center")}>
        {items.map((item, i) => {
          const navItem = toItem(item);
          const isActive = i === active;

          return (
            <Segment
              key={`${i}-${navItem.label}`}
              // closed seams pull in a pixel so no hairline shows through
              gap={i === 0 ? 0 : open(i) ? span : -1}
              span={span}
              hasSeam={i > 0}
              leftFill={fill(i - 1)}
              rightFill={fill(i)}
              reduced={reduced}
              orientation={orientation}
              cornerFill={cornerFill}
              className={cn(restClassName, hoverClassName, isActive ? FADE_IN : FADE_OUT)}
              style={{ backgroundColor: isActive ? activeColor : undefined }}
            >
              <NavLabel
                {...navItem}
                isActive={isActive}
                size={size}
                activeLabelColor={activeLabelColor}
                restTextClassName={restTextClassName}
                itemClassName={itemClassName}
                onSelect={() => {
                  if (value === undefined) setUncontrolled(i);
                  onChange?.(i);
                }}
              />
            </Segment>
          );
        })}
      </ul>
    </nav>
  );
}
