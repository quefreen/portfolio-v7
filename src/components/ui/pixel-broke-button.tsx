import React from "react";
import "./pixel-broke-button.css";

// Each entry is how many pixel-widths that row's square is offset
// outward, staggering the button's left/right edges into a jagged,
// pixel-art silhouette instead of a straight line.
const leftPixelIndices = [0, 0, 1, 3, 4, 0, 0, 2, 0, 0, 0, 1];
const rightPixelIndices = [3, 0, 0, 0, 4, 0, 0, 2, 1, 3, 0, 0];

export const Button03 = ({
  text = "Pixel-Broke",
  href = "#",
}: {
  text?: string;
  href?: string;
}) => {
  return (
    <a href={href} className="button03 w-inline-block">
      <span className="button03_bg">
        <span className="button03_bg-left">
          {leftPixelIndices.map((index, i) => (
            <span
              key={`left-${i}`}
              style={{ "--index": index } as React.CSSProperties}
              className="button03_bg-pixel"
            ></span>
          ))}
        </span>
        <span className="button03_bg-mid"></span>
        <span className="button03_bg-right">
          {rightPixelIndices.map((index, i) => (
            <span
              key={`right-${i}`}
              style={
                {
                  "--index": index,
                  // Cascade: each row's break-open animates slightly after
                  // the one above it, so hover reads as a wave down the edge.
                  "--delay": `${i * 18}ms`,
                } as React.CSSProperties
              }
              className="button03_bg-pixel"
            ></span>
          ))}
        </span>
      </span>
      <span data-text={text} className="button03_inner">
        <span className="button03_text">{text}</span>
      </span>
    </a>
  );
};
