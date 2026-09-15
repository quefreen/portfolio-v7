// Ported from gradlab.app's "Export Code" feature (function `or(e)` in their
// bundle) — generates a fully self-contained HTML file that renders the
// current shader with no external dependencies.

import { FRAGMENT_SHADER, VERTEX_SHADER } from "./glsl";
import type { EngineParams } from "./useShaderEngine";

export function buildStandaloneHtml(p: EngineParams, bgImageDataUrl?: string | null) {
  const colorsJson = JSON.stringify(p.colors);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Shader — Exported</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #000; }
  canvas { display: block; width: 100%; height: 100%; }
  #text-canvas { position: absolute; top: 0; left: 0; z-index: 5; pointer-events: none; }
  .noise-overlay {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background-size: 128px 128px; pointer-events: none; z-index: 10;
    mix-blend-mode: ${p.grainBlend}; opacity: ${(p.grain / 100) * 0.6};
  }
</style>
</head>
<body>
<div style="position:relative; width:100%; height:100%;">
<canvas id="glCanvas"></canvas>
<canvas id="text-canvas"></canvas>
<div class="noise-overlay" id="noiseOverlay"></div>
</div>
<script id="vertex-shader" type="x-shader/x-vertex">${VERTEX_SHADER}</script>
<script id="fragment-shader" type="x-shader/x-fragment">${FRAGMENT_SHADER}</script>
<script>
(function() {
  const COLORS = ${colorsJson};
  const FLOW_TYPE = ${p.type};
  const ZOOM = ${p.zoom} * 0.028 + 0.2;
  const FLOW_SPEED = ${p.speed} * 0.02;
  const LIQUID_STR = ${p.liquid} * 0.02;
  const MORPH = ${p.morph} / 100.0 * 3.0;
  const ROTATION = ${p.rotation} * (Math.PI / 180.0);
  const ART_ENABLE = ${p.artEnable ? 1 : 0};
  const ART_TYPE = ${p.artType};
  const ART_SIZE = ${p.artSize};
  const ART_SHAPE = ${p.artShape};
  const ART_CONTRAST = ${p.artContrast};
  const GRAIN = ${p.grain};

  if (GRAIN > 0) {
    const nc = document.createElement('canvas'); nc.width = 256; nc.height = 256;
    const nctx = nc.getContext('2d');
    const img = nctx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255;
      img.data[i] = v; img.data[i+1] = v; img.data[i+2] = v; img.data[i+3] = 255;
    }
    nctx.putImageData(img, 0, 0);
    document.getElementById('noiseOverlay').style.backgroundImage = 'url(' + nc.toDataURL() + ')';
  }

  const canvas = document.getElementById('glCanvas');
  const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true });

  function createShader(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  }
  const program = gl.createProgram();
  gl.attachShader(program, createShader(gl.VERTEX_SHADER, document.getElementById('vertex-shader').textContent));
  gl.attachShader(program, createShader(gl.FRAGMENT_SHADER, document.getElementById('fragment-shader').textContent));
  gl.linkProgram(program); gl.useProgram(program);

  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
  const pos = gl.getAttribLocation(program, 'position');
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0); gl.enableVertexAttribArray(pos);

  const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0,0,0,255]));
  let HAS_BG = ${bgImageDataUrl ? 1 : 0};
  ${
    bgImageDataUrl
      ? `(function() {
    const bgImg = new Image();
    bgImg.onload = function() {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgImg);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    };
    bgImg.src = '${bgImageDataUrl}';
  })();`
      : ""
  }

  const loc = (n) => gl.getUniformLocation(program, n);
  let _refHeight = 0;
  function resize() {
    const dpr = Math.max(2, window.devicePixelRatio || 1);
    canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr;
    if (!_refHeight) _refHeight = canvas.height;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  window.addEventListener('resize', resize); resize();

  function render(time) {
    time *= 0.001;
    gl.uniform2f(loc('u_resolution'), canvas.width, canvas.height);
    gl.uniform1f(loc('u_ref_height'), _refHeight || canvas.height);
    gl.uniform1f(loc('u_time'), time);
    gl.uniform1i(loc('u_colorCount'), COLORS.length);
    const cd = new Float32Array(8 * 3);
    COLORS.forEach((hex, i) => {
      cd[i*3]   = parseInt(hex.slice(1,3),16)/255;
      cd[i*3+1] = parseInt(hex.slice(3,5),16)/255;
      cd[i*3+2] = parseInt(hex.slice(5,7),16)/255;
    });
    gl.uniform3fv(loc('u_colors'), cd);
    gl.uniform1f(loc('u_flow_type'), FLOW_TYPE);
    gl.uniform1f(loc('u_zoom'), ZOOM);
    gl.uniform2f(loc('u_pan'), ${p.panX}, ${p.panY});
    gl.uniform1f(loc('u_flow_speed'), FLOW_SPEED);
    gl.uniform1f(loc('u_liquid_str'), LIQUID_STR);
    gl.uniform1f(loc('u_morph'), MORPH);
    gl.uniform1f(loc('u_rotation'), ROTATION);
    gl.uniform1i(loc('u_enable_art'), ART_ENABLE);
    gl.uniform1f(loc('u_art_type'), ART_TYPE);
    gl.uniform1f(loc('u_art_size'), ART_SIZE);
    gl.uniform1f(loc('u_art_shape'), ART_SHAPE);
    gl.uniform1f(loc('u_art_contrast'), ART_CONTRAST);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(loc('u_bg_texture'), 0);
    gl.uniform1i(loc('u_has_bg_texture'), HAS_BG);
    gl.uniform1i(loc('u_color_mode'), ${p.colorMode});
    gl.uniform1f(loc('u_blend_bias'), ${p.blendBias / 100});
    gl.uniform1f(loc('u_blend_sharp'), ${p.blendSharp / 100});
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();
</script>
</body>
</html>`;
}
