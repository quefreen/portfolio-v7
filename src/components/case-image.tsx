import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";

export function CaseImage({
  src,
  alt = "",
  colClassName = "col-span-4 md:col-span-8 lg:col-span-12 lg:col-start-1",
  spacingClassName = "mt-sp-5",
  rootRef,
  boxRef,
  dark = false,
  objectPosition = "center",
  framePadding = "",
  background = "bg-zinc-200",
  shadow = "",
}: {
  src?: string;
  alt?: string;
  /** Grid placement for the image itself — full literal Tailwind classes (defaults to the full 12 columns). */
  colClassName?: string;
  /** Top margin above this block — full literal Tailwind class (defaults to sp-5). */
  spacingClassName?: string;
  /** Ref on the outer Container — lets other elements measure this block's bottom edge. */
  rootRef?: React.RefObject<HTMLDivElement | null>;
  /** Ref on the image box itself — lets other elements measure its own top/height (e.g. its vertical midpoint). */
  boxRef?: React.RefObject<HTMLDivElement | null>;
  /** Matches the corner-mask cutout to a dark section's background instead of the page's. */
  dark?: boolean;
  /** Crop anchor for the `object-cover` image — e.g. "top" for a tall image whose relevant content sits at the top. */
  objectPosition?: string;
  /** Padding classes inset the image within the box, revealing the box background as a frame — corner masks stay at the box's true outer corners regardless. */
  framePadding?: string;
  /** Box background class — defaults to the placeholder gray. */
  background?: string;
  /** Drop-shadow class for the box, e.g. matching CaseSlider's — off by default. */
  shadow?: string;
}) {
  return (
    <Container ref={rootRef} className={spacingClassName}>
      <Grid className="items-start">
        <div
          ref={boxRef}
          className={`relative h-[360px] overflow-hidden md:h-[600px] ${background} ${shadow} ${framePadding} ${colClassName}`}
        >
          {src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover"
              style={{ objectPosition }}
            />
          )}
          <CornerMasks fill={dark ? "rgb(23, 23, 23)" : "#fafaf8"} />
        </div>
      </Grid>
    </Container>
  );
}
