"use client";

import { useEffect, useRef } from "react";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./glsl";
import { GEM_SMOKE_TYPE } from "./controls-config";
import type { ShaderParams } from "./presets";

export type EngineParams = ShaderParams & {
  canvasWidth: number;
  canvasHeight: number;
};

type Locations = Record<string, WebGLUniformLocation | null>;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("createShader failed");
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile error: ${info}`);
  }
  return shader;
}

function hexToRgbTriplet(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16) / 255,
    parseInt(hex.slice(3, 5), 16) / 255,
    parseInt(hex.slice(5, 7), 16) / 255,
  ];
}

export type ShaderEngine = {
  captureFrame: (scale?: number) => Promise<Blob | null>;
  setBackgroundImage: (img: HTMLImageElement | null) => void;
  gl: WebGLRenderingContext | null;
};

/**
 * Owns the WebGL2 fullscreen-triangle program from glsl.ts and runs the
 * render loop. `paramsRef` is read every frame (not a dependency) so param
 * changes never restart the GL context — mirrors the original app reading
 * live control values inside its rAF loop.
 */
export function useShaderEngine(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  paramsRef: React.RefObject<EngineParams>,
  engineRef: React.RefObject<ShaderEngine | null>,
) {
  const startRef = useRef<number>(0);
  const refHeightRef = useRef(0);
  const bgTextureRef = useRef<WebGLTexture | null>(null);
  const hasBgRef = useRef(false);
  // Reused every frame instead of allocated fresh — its contents are fully
  // overwritten up to p.colors.length each time, and u_colorCount tells the
  // shader to ignore anything stale past that.
  const colorDataRef = useRef(new Float32Array(8 * 3));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { preserveDrawingBuffer: true });
    if (!gl) return;

    const program = gl.createProgram()!;
    gl.attachShader(program, compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER));
    gl.attachShader(program, compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );
    const posLoc = gl.getAttribLocation(program, "position");
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(posLoc);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([0, 0, 0, 255]),
    );
    bgTextureRef.current = tex;

    const loc = (name: string) => gl.getUniformLocation(program, name);
    const locs: Locations = {
      res: loc("u_resolution"),
      refHeight: loc("u_ref_height"),
      time: loc("u_time"),
      colors: loc("u_colors"),
      count: loc("u_colorCount"),
      type: loc("u_flow_type"),
      zoom: loc("u_zoom"),
      pan: loc("u_pan"),
      flow: loc("u_flow_speed"),
      liquid: loc("u_liquid_str"),
      morph: loc("u_morph"),
      rotation: loc("u_rotation"),
      artEnable: loc("u_enable_art"),
      artType: loc("u_art_type"),
      artSize: loc("u_art_size"),
      artShape: loc("u_art_shape"),
      artContrast: loc("u_art_contrast"),
      bgTexture: loc("u_bg_texture"),
      hasBgTexture: loc("u_has_bg_texture"),
      colorMode: loc("u_color_mode"),
      blendBias: loc("u_blend_bias"),
      blendSharp: loc("u_blend_sharp"),
    };

    function resize() {
      if (!canvas) return;
      const dpr = Math.max(2, window.devicePixelRatio || 1);
      // The backing store must match this canvas's own displayed box, not
      // the fixed export size (p.canvasWidth/canvasHeight) — that constant
      // is only the PNG export resolution (see captureFrame below). Tying
      // live rendering to it stretched every tile whose box isn't 640:360
      // to that aspect, squeezing the material sideways. Reading the actual
      // rect keeps each tile's own aspect ratio (fill, not stretch).
      const rect = canvas.getBoundingClientRect();
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w;
        canvas.height = h;
        // Viewport state persists in the GL context until changed, so this
        // only needs to run when the backing store actually resized —
        // not unconditionally every frame.
        gl!.viewport(0, 0, canvas.width, canvas.height);
      }
      if (!refHeightRef.current) refHeightRef.current = canvas.height;
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0;
    startRef.current = performance.now();

    function render(now: number) {
      if (!canvas || !gl) return;
      const p = paramsRef.current;
      // ShaderSurface swaps to <GemSmoke> (a separate third-party
      // component) for this style and hides this canvas — no point
      // resizing/drawing an invisible WebGL surface every frame.
      if (p.type === GEM_SMOKE_TYPE) {
        raf = requestAnimationFrame(render);
        return;
      }
      resize();
      const time = (now - startRef.current) * 0.001;

      gl.uniform2f(locs.res, canvas.width, canvas.height);
      gl.uniform1f(locs.refHeight, refHeightRef.current || canvas.height);
      gl.uniform1f(locs.time, time);
      gl.uniform1i(locs.count, p.colors.length);

      const cd = colorDataRef.current;
      p.colors.forEach((hex, i) => {
        const [r, g, b] = hexToRgbTriplet(hex);
        cd[i * 3] = r;
        cd[i * 3 + 1] = g;
        cd[i * 3 + 2] = b;
      });
      gl.uniform3fv(locs.colors, cd);

      gl.uniform1f(locs.type, p.type);
      gl.uniform1f(locs.zoom, p.zoom * 0.028 + 0.2);
      gl.uniform2f(locs.pan, p.panX, p.panY);
      gl.uniform1f(locs.flow, p.speed * 0.02);
      gl.uniform1f(locs.liquid, p.liquid * 0.02);
      gl.uniform1f(locs.morph, (p.morph / 100) * 3);
      gl.uniform1f(locs.rotation, p.rotation * (Math.PI / 180));
      gl.uniform1i(locs.artEnable, p.artEnable ? 1 : 0);
      gl.uniform1f(locs.artType, p.artType);
      const dpr = Math.max(2, window.devicePixelRatio || 1);
      gl.uniform1f(locs.artSize, p.artSize * dpr);
      gl.uniform1f(locs.artShape, p.artShape);
      gl.uniform1f(locs.artContrast, p.artContrast);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, bgTextureRef.current);
      gl.uniform1i(locs.bgTexture, 0);
      gl.uniform1i(locs.hasBgTexture, hasBgRef.current ? 1 : 0);
      gl.uniform1i(locs.colorMode, p.colorMode);
      gl.uniform1f(locs.blendBias, p.blendBias / 100);
      gl.uniform1f(locs.blendSharp, p.blendSharp / 100);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    engineRef.current = {
      gl,
      setBackgroundImage(img) {
        if (!img) {
          hasBgRef.current = false;
          return;
        }
        gl.bindTexture(gl.TEXTURE_2D, bgTextureRef.current);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        hasBgRef.current = true;
      },
      captureFrame(scale = 1) {
        return new Promise((resolve) => {
          if (!canvas) return resolve(null);
          const prevW = canvas.width;
          const prevH = canvas.height;
          const p = paramsRef.current;
          canvas.width = Math.round(p.canvasWidth * scale);
          canvas.height = Math.round(p.canvasHeight * scale);
          gl.viewport(0, 0, canvas.width, canvas.height);
          render(performance.now());
          canvas.toBlob((blob) => {
            canvas.width = prevW;
            canvas.height = prevH;
            gl.viewport(0, 0, canvas.width, canvas.height);
            resolve(blob);
          }, "image/jpeg", 0.95);
        });
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      gl.deleteProgram(program);
      gl.deleteBuffer(buf);
      gl.deleteTexture(tex);
      engineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
