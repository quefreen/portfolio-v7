"use client";

import * as React from "react";
import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";
import { StepPlayer } from "./ui/step-player";

const DEFAULT_IMAGES = ["/msd_001.jpg", "/msd_002.jpg", "/msd_003.jpg", "/msd_004.jpg"];

export function CaseSlider({
  images = DEFAULT_IMAGES,
  altPrefix = "MSD case screen",
  colClassName = "col-span-4 md:col-span-8 lg:col-span-12 lg:col-start-1",
  spacingClassName = "mt-sp-5",
  rootRef,
  boxRef,
  dark = false,
  /** Renders only the first frame — no cross-fade, no StepPlayer, no interaction. */
  staticFrame = false,
  /** Full container width, height set by the image's own aspect ratio instead of the fixed 347/240 crop. */
  naturalAspect = false,
  /** object-position for the cropped (non-naturalAspect) frame — "center" by default. */
  objectPosition = "center",
}: {
  images?: string[];
  altPrefix?: string;
  colClassName?: string;
  spacingClassName?: string;
  rootRef?: React.RefObject<HTMLDivElement | null>;
  boxRef?: React.RefObject<HTMLDivElement | null>;
  dark?: boolean;
  staticFrame?: boolean;
  naturalAspect?: boolean;
  objectPosition?: string;
}) {
  const [index, setIndex] = React.useState(0);

  return (
    <Container ref={rootRef} className={spacingClassName}>
      <Grid className="items-start">
        <div
          ref={boxRef}
          className={`relative ${naturalAspect ? "" : "aspect-[347/240]"} ${colClassName}`}
        >
          <div className={naturalAspect ? "relative w-full overflow-hidden bg-zinc-200" : "absolute inset-0 overflow-hidden bg-zinc-200"}>
            {staticFrame ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={images[0]}
                alt={`${altPrefix} 1`}
                className={naturalAspect ? "block h-auto w-full" : "absolute inset-0 h-full w-full object-cover"}
                style={naturalAspect ? undefined : { objectPosition }}
              />
            ) : (
              images.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt={`${altPrefix} ${i + 1}`}
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out"
                  style={{ opacity: i === index ? 1 : 0 }}
                />
              ))
            )}
            <CornerMasks fill={dark ? "rgb(23, 23, 23)" : "#fafaf8"} />
          </div>
        </div>

        {!staticFrame && (
          <div className={`relative mt-sp-2 flex justify-center ${colClassName}`}>
            <StepPlayer
              steps={images.length}
              value={index}
              onValueChange={setIndex}
              defaultPlaying
              loop
              duration={4000}
              seekable
              size={40}
            />
          </div>
        )}
      </Grid>
    </Container>
  );
}
