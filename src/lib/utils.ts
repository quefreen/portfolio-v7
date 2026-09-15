import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Glues the last two words of a line with a non-breaking space so a
 * reflow never strands a single word alone on the last line (a widow).
 * `text-wrap: pretty` handles most cases but isn't supported everywhere
 * (Firefox), so this guarantees it regardless of browser or column width.
 * Multi-line strings (manual `\n` breaks) get the fix applied per line.
 */
export function noWidow(text: string): string {
  return text
    .split("\n")
    .map((line) => {
      const lastSpace = line.lastIndexOf(" ");
      if (lastSpace === -1) return line;
      return `${line.slice(0, lastSpace)} ${line.slice(lastSpace + 1)}`;
    })
    .join("\n");
}
