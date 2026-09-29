"use client";

import { useState } from "react";
import { CornerMasks } from "./corner-masks";

/**
 * A "selected work" case card: an accent-colored header with a two-tone
 * headline, a small fanned stack of screenshot mockups below (back one
 * carries the CTA pill), and a hairline footer in the same accent.
 * Pixel values below are Figma handoff decimals rounded to the nearest
 * 4px multiple, per the project's spacing rule.
 */
export function SelectedWorkCard({
  accent,
  headline,
  headlineEmphasis,
  images,
  illustration,
  fullBleed = false,
  backgroundImage,
  headerFill,
  topImage,
  headlinePosition = "bottom",
  headlineImage,
  hoverBg,
  className = "",
}: {
  /** Header/footer background, e.g. "#48aca9". */
  accent: string;
  headline: string;
  headlineEmphasis: string;
  /** Two screenshots for the mockup stack — [back, front]. Ignored when `illustration` is set. */
  images?: [string, string];
  /** Custom centerpiece that replaces the screenshot stack. */
  illustration?: React.ReactNode;
  /** Drop the header bar so the illustration fills the whole card; headline overlays bottom-left instead. */
  fullBleed?: boolean;
  /** Image covering the entire card (behind header/illustration/footer) instead of the flat accent fill. */
  backgroundImage?: string;
  /** Overrides the header/illustration background color, e.g. "#fff". Defaults to `accent`; text gradient/footer still use `accent`. */
  headerFill?: string;
  /** Screenshot pinned to the top-center of the card, above the illustration/headline. */
  topImage?: string;
  /** Where the headline sits when `fullBleed` (no `topImage`). */
  headlinePosition?: "top" | "bottom" | "center" | "top-center";
  /** Pre-rendered headline artwork — replaces the CSS gradient-text headline entirely when set. */
  headlineImage?: string;
  /** Background color (header + body) and headline-image color swap on hover. */
  hoverBg?: string;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const bg = hovered && hoverBg ? hoverBg : (headerFill ?? accent);
  // inline-block (not inline) so the gradient's background box is computed once
  // across all of this span's own wrapped lines — a plain inline span restarts
  // the gradient at every line break in real browsers.
  const radialSpanStyle = (
    from: string,
    to: string,
    toStop: string,
    radii = "171.43% 171.43%",
  ): React.CSSProperties => ({
    display: "inline-block",
    background: `radial-gradient(${radii} at 50% 0%, ${from} 0%, ${to} ${toStop})`,
    backgroundClip: "text",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  });

  const secondCommaIndex = headline.indexOf(",", headline.indexOf(",") + 1);
  const headlineLeadIn = secondCommaIndex === -1 ? headline : headline.slice(0, secondCommaIndex + 1);
  const headlineRest = secondCommaIndex === -1 ? "" : headline.slice(secondCommaIndex + 1);

  const renderHeadline = (extraClassName = "") =>
    headlineImage ? (
      // Filter transitions (brightness(0) invert(1)) interpolate each
      // function's parameter independently, so animating `filter` itself
      // washes through a muddy, half-desaturated intermediate state instead
      // of a clean fade — reads as out of sync with the card's own
      // (perfectly smooth) background-color transition. Crossfading a
      // second, statically-pre-inverted copy on top via opacity avoids
      // that entirely, and shares the exact same duration/ease/delay as
      // the bg so the two genuinely move together.
      <span className={`relative inline-block h-[114px] ${extraClassName}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={headlineImage} alt={`${headline} ${headlineEmphasis}`} className="h-full w-auto" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={headlineImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-auto transition-opacity duration-[600ms] ease-signature delay-150"
          style={{ filter: "brightness(0) invert(1)", opacity: hovered && hoverBg ? 1 : 0 }}
        />
      </span>
    ) : (
    <p
      className={`text-[2rem] leading-tight ${extraClassName}`}
      style={
        headerFill
          ? undefined
          : {
              background: `radial-gradient(171.43% 171.43% at 50% 0%, #FFF 13.94%, ${accent} 100%)`,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }
      }
    >
      {headerFill ? (
        <>
          <span style={radialSpanStyle("#000", accent, "35.58%")}>{headlineLeadIn}</span>
          <span style={radialSpanStyle("#000", accent, "88.94%", "171.43% 260%")}>{headlineRest}</span>
        </>
      ) : (
        headline
      )}{" "}
      <span
        style={
          headerFill
            ? { ...radialSpanStyle("#000", accent, "35.58%", "171.43% 400%"), fontWeight: 400 }
            : { WebkitTextFillColor: "#fff", color: "#fff" }
        }
      >
        {headlineEmphasis}
      </span>
    </p>
    );

  return (
    <div
      className={`relative isolate flex h-[560px] w-full md:h-[660px] flex-col overflow-hidden bg-white transition-colors duration-[600ms] ease-signature ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {backgroundImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={backgroundImage} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
      )}

      {!fullBleed && (
        <div
          className="flex items-center justify-center px-sp-2 py-sp-3 transition-colors duration-[600ms] ease-signature"
          style={{ backgroundColor: backgroundImage ? undefined : bg }}
        >
          {renderHeadline()}
        </div>
      )}

      <div
        className="relative flex flex-1 items-start justify-center overflow-hidden px-sp-2 py-sp-2 transition-colors duration-[600ms] ease-signature"
        style={{ backgroundColor: backgroundImage ? undefined : bg }}
      >
        {topImage ? (
          <div className="flex h-full w-full flex-col">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={topImage} alt="" className="w-full rounded-[4px] shadow-xl" />
            {fullBleed && <div className="flex flex-1 items-center">{renderHeadline("max-w-full")}</div>}
          </div>
        ) : (
          <>
            {fullBleed &&
              (headlinePosition === "center" || headlinePosition === "top-center" ? (
                <div
                  className={`absolute z-10 flex justify-center text-center ${
                    headlinePosition === "top-center" ? "inset-x-0 top-sp-3" : "inset-0 items-center"
                  }`}
                >
                  {renderHeadline("max-w-[90%]")}
                </div>
              ) : (
                <div className={`absolute left-sp-2 z-10 ${headlinePosition === "top" ? "top-sp-2" : "bottom-sp-2"}`}>
                  {renderHeadline("max-w-full")}
                </div>
              ))}

            {illustration ? (
              <div className="flex h-full w-full items-center justify-center">{illustration}</div>
            ) : images ? (
              // stack box sized to exactly bound both cards — back at (0,0),
              // front at (offsetX,offsetY) — so it has no built-in slack on
              // any side and the section's own px/py-sp-2 is the only
              // padding, equal left/right/top/bottom
              <div className="relative h-[500px] w-[332px] max-md:scale-[0.8]">
                {/* back card — extends full stack height so its bottom-left corner
                    (uncovered by the front card, which only starts at x:96) isn't
                    left as a bare accent-colored gap */}
                <div className="absolute left-0 top-0 h-[500px] w-[236px] overflow-hidden rounded-[4px] bg-white shadow-xl">
                  <div className="absolute inset-0 -z-10 translate-x-1 translate-y-1 rounded-[4px]" style={{ backgroundColor: "#bf0000" }} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={images![0]} alt="" className="h-full w-full object-cover" />
                </div>

                {/* front card — plain, offset right and down over the back one */}
                <div className="absolute left-[96px] top-[28px] h-[472px] w-[236px] overflow-hidden rounded-[4px] bg-white shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={images![1]} alt="" className="h-full w-full object-cover" />
                </div>
              </div>
            ) : null}
          </>
        )}
      </div>

      {!headerFill && <div className="h-px w-full" style={{ backgroundColor: accent }} />}

      <CornerMasks fill="#fafaf8" />
    </div>
  );
}
