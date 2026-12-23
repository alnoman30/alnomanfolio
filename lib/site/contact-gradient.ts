// @ts-nocheck
// Ported 1:1 from the original vanilla script (assets/js/contact-gradient.js) so every animation and
// interaction behaves exactly as before. Type-checking is off for this file only; the
// behaviour is unchanged apart from the small Next.js notes marked "Next.js:".
/* =========================================================================
   Contact card · animated shader gradient with film grain
   A light, dependency-free take on the ShaderGradient "water plane" look:
   the icy palette of the hero name (white, frost, ice, soft blue) flows through
   soft simplex-noise waves, with a moving grain on top. Plain WebGL, one full-card quad.
   Pauses when the card is off screen and while the page scrolls, and draws at most
   30 frames a second (film grain needs no more); one still frame for reduced motion.
   If WebGL is missing, the CSS gradient on .contact__bg stays as the fallback.
   ========================================================================= */
import { isScrolling } from "./scroll-busy";

export function initContactGradient(): void {
  var host = document.querySelector(".contact__bg");
  if (!host) return;
  var canvas = document.createElement("canvas");
  var gl = canvas.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false });
  if (!gl) return;
  host.appendChild(canvas);

  var vsrc = "attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }";
  var fsrc =
    "precision highp float;" +
    "varying vec2 vUv;" +
    "uniform float uTime;" +
    "uniform vec2 uRes;" +
    // 2D simplex noise (Ashima / Ian McEwan, MIT)
    "vec3 permute(vec3 x){ return mod(((x * 34.0) + 1.0) * x, 289.0); }" +
    "float snoise(vec2 v){" +
    "  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);" +
    "  vec2 i = floor(v + dot(v, C.yy));" +
    "  vec2 x0 = v - i + dot(i, C.xx);" +
    "  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);" +
    "  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;" +
    "  i = mod(i, 289.0);" +
    "  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));" +
    "  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);" +
    "  m = m * m; m = m * m;" +
    "  vec3 x = 2.0 * fract(p * C.www) - 1.0;" +
    "  vec3 h = abs(x) - 0.5;" +
    "  vec3 ox = floor(x + 0.5);" +
    "  vec3 a0 = x - ox;" +
    "  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);" +
    "  vec3 g; g.x = a0.x * x0.x + h.x * x0.y; g.yz = a0.yz * x12.xz + h.yz * x12.yw;" +
    "  return 130.0 * dot(m, g);" +
    "}" +
    "float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }" +
    "void main(){" +
    "  vec2 uv = vUv;" +
    "  vec2 p = vec2(uv.x * uRes.x / uRes.y, uv.y);" +
    "  float t = uTime * 0.12;" +
    // domain-warped waves, like a slowly rolling water plane
    "  vec2 q = vec2(snoise(p * 0.45 + vec2(t, -t * 0.6)), snoise(p * 0.45 + vec2(-t * 0.8, t * 0.5) + 4.2));" +
    "  float n1 = snoise(p * 0.55 + q * 0.7 + vec2(0.0, t));" +
    "  float n2 = snoise(p * 0.4 - q * 0.6 + vec2(t * 0.7, 2.0));" +
    "  vec3 cW = vec3(0.980, 0.990, 1.0);" +    // white with a breath of blue
    "  vec3 cF = vec3(0.894, 0.929, 1.0);" +    // #e4edff frost
    "  vec3 cI = vec3(0.725, 0.816, 1.0);" +    // #b9d0ff ice
    "  vec3 cS = vec3(0.561, 0.706, 1.0);" +    // #8fb4ff soft blue
    "  vec3 cD = vec3(0.435, 0.553, 1.0);" +    // #6f8dff the deepest step
    "  vec3 col = mix(cS, cI, smoothstep(-0.7, 0.15, n1));" +
    "  col = mix(col, cF, smoothstep(0.0, 0.75, n1));" +
    "  col = mix(col, cW, smoothstep(0.1, 0.85, n2) * 0.9);" +
    // blue depth in the troughs and toward the bottom-left, so the ice keeps its shape
    "  col = mix(col, cD, smoothstep(0.25, 0.95, -n2 * 0.8 - n1 * 0.35) * 0.7);" +
    "  col = mix(col, cS, smoothstep(0.6, 1.2, (1.0 - uv.y) * 0.8 + (1.0 - uv.x) * 0.3 + q.y * 0.2) * 0.65);" +
    // moving film grain
    "  float g = hash(gl_FragCoord.xy + fract(uTime * 7.0) * 97.0) - 0.5;" +
    "  col += g * 0.07;" +
    "  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);" +
    "}";

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  var vs = shader(gl.VERTEX_SHADER, vsrc), fs = shader(gl.FRAGMENT_SHADER, fsrc);
  if (!vs || !fs) { canvas.remove(); return; }
  var prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(prog);

  var buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  var aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  var uTime = gl.getUniformLocation(prog, "uTime");
  var uRes = gl.getUniformLocation(prog, "uRes");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var visible = false, raf = 0;
  var FRAME = 1000 / 30 - 4;   // ms between two drawings, a little under 1/30 s so no frame is missed
  var clock = 8, last = 0;     // seconds of motion so far; stands still while nothing is drawn

  function resize() {
    // the gradient is soft, so a capped pixel ratio keeps it cheap without losing anything
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = Math.max(1, Math.round(host.clientWidth * dpr)), h = Math.max(1, Math.round(host.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uRes, w, h);
  }
  function draw() {
    gl.uniform1f(uTime, clock);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  function loop(now) {
    raf = 0;
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    if (isScrolling()) { last = now; return; } // the page is moving: keep the picture it has
    if (now - last < FRAME) return;
    clock += Math.min(now - last, 100) / 1000;
    last = now;
    draw();
  }
  function kick() {
    if (reduce) { draw(); return; }
    if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(loop); }
  }

  resize();
  draw();
  host.classList.add("is-gl");

  if ("ResizeObserver" in window) new ResizeObserver(function () { resize(); draw(); }).observe(host);
  else window.addEventListener("resize", function () { resize(); draw(); });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      kick();
    }).observe(host);
  } else { visible = true; kick(); }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { visible = false; } else { var r = host.getBoundingClientRect(); visible = r.bottom > 0 && r.top < innerHeight; kick(); }
  });
  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); visible = false; host.classList.remove("is-gl"); });
}
