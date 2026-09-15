import "./book.css";

/**
 * Pure-CSS 3D book hover — front cover, spine and back cover as one box,
 * rotating open on hover/focus. Width/height/depth are per-instance CSS
 * custom properties, so each book on the page can have its own footprint
 * without a new class per size.
 */
export function Book({
  width,
  height,
  depth = 48,
  color = "#01060f",
  href = "",
  imgSrc,
  imgAlt = "",
}: {
  width: number;
  height: number;
  depth?: number;
  color?: string;
  href?: string;
  imgSrc?: string;
  imgAlt?: string;
}) {
  return (
    <a
      className="book-container"
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      style={
        {
          "--book-w": `${width}px`,
          "--book-h": `${height}px`,
          "--book-depth": `${depth}px`,
          "--book-color": color,
          width,
          height,
        } as React.CSSProperties
      }
    >
      <div className="book">
        <div className="book-cover">
          {imgSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imgSrc} alt={imgAlt} loading="lazy" className="book-cover-img" />
          )}
        </div>
      </div>
    </a>
  );
}
