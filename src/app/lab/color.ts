// Color-space helpers mirroring the GLSL functions in glsl.ts (srgbToLinear,
// linearToOklab, oklabToOklch, ...), used on the JS side for the palette UI
// (random colors, image color extraction) — kept numerically identical so a
// value picked here matches what the shader renders.

export type RGB = [number, number, number]; // 0..1

export function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  return [r, g, b];
}

export function rgbToHex([r, g, b]: RGB): string {
  const c = (v: number) =>
    Math.round(Math.min(1, Math.max(0, v)) * 255)
      .toString(16)
      .padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`.toUpperCase();
}

export function srgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function linearToSrgb(c: number): number {
  const v = Math.min(1, Math.max(0, c));
  return v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
}

export function linearRgbToOklab([r, g, b]: RGB): RGB {
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  const l_ = Math.cbrt(l);
  const m_ = Math.cbrt(m);
  const s_ = Math.cbrt(s);
  return [
    0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_,
  ];
}

export function oklabToLinearRgb([L, a, b]: RGB): RGB {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
  ];
}

export function oklabToOklch([L, a, b]: RGB): RGB {
  const C = Math.hypot(a, b);
  const H = Math.atan2(b, a);
  return [L, C, H];
}

export function oklchToOklab([L, C, H]: RGB): RGB {
  return [L, C * Math.cos(H), C * Math.sin(H)];
}

export function hexToOklch(hex: string): RGB {
  const rgb = hexToRgb(hex).map(srgbToLinear) as RGB;
  return oklabToOklch(linearRgbToOklab(rgb));
}

export function oklchToHex([L, C, H]: RGB): string {
  const linear = oklabToLinearRgb(oklchToOklab([L, C, H]));
  return rgbToHex(linear.map(linearToSrgb) as RGB);
}

/** Random hex color with decent lightness/chroma spread, picked in OKLCH so it always looks vivid. */
export function randomColor(): string {
  const L = 0.45 + Math.random() * 0.4;
  const C = 0.08 + Math.random() * 0.14;
  const H = Math.random() * Math.PI * 2;
  return oklchToHex([L, C, H]);
}

/** Median-cut style dominant color extraction from an ImageData buffer. */
export function extractPalette(imageData: ImageData, count: number): string[] {
  const { data } = imageData;
  type Box = { pixels: RGB[] };
  const pixels: RGB[] = [];
  const step = Math.max(1, Math.floor(data.length / 4 / 20000)); // cap sample count
  for (let i = 0; i < data.length; i += 4 * step) {
    if (data[i + 3] < 16) continue;
    pixels.push([data[i], data[i + 1], data[i + 2]]);
  }
  if (pixels.length === 0) return Array(count).fill("#888888");

  const boxes: Box[] = [{ pixels }];

  const rangeOf = (box: Box, ch: number) => {
    let min = 255,
      max = 0;
    for (const p of box.pixels) {
      if (p[ch] < min) min = p[ch];
      if (p[ch] > max) max = p[ch];
    }
    return max - min;
  };

  while (boxes.length < count) {
    let boxIdx = 0;
    let boxRange = -1;
    let boxCh = 0;
    boxes.forEach((box, i) => {
      for (let ch = 0; ch < 3; ch++) {
        const r = rangeOf(box, ch);
        if (r > boxRange) {
          boxRange = r;
          boxIdx = i;
          boxCh = ch;
        }
      }
    });
    const box = boxes[boxIdx];
    if (box.pixels.length < 2) break;
    const sorted = [...box.pixels].sort((a, b) => a[boxCh] - b[boxCh]);
    const mid = Math.floor(sorted.length / 2);
    boxes.splice(boxIdx, 1, { pixels: sorted.slice(0, mid) }, { pixels: sorted.slice(mid) });
  }

  return boxes.slice(0, count).map((box) => {
    const n = box.pixels.length || 1;
    const avg = box.pixels.reduce(
      (acc, p) => [acc[0] + p[0], acc[1] + p[1], acc[2] + p[2]] as RGB,
      [0, 0, 0] as RGB,
    );
    return rgbToHex([avg[0] / n / 255, avg[1] / n / 255, avg[2] / n / 255]);
  });
}
