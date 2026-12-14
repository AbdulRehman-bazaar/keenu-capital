// The fluid orb in "What you can finance", drawn with a WebGL shader. Without WebGL the CSS orb
// in the markup stays. It animates only while on screen and the tab is visible; with reduced
// motion it draws one still frame.
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./orb-shaders";

type Rgb = [number, number, number];

const hex = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Rgb;

// Palette in the Keenu Capital logo range (purple #7458fc, navy #201c4c), no black
const PALETTE = {
  cLow: hex("#4b36d9"),
  cMid: hex("#7458fc"),
  cMain: hex("#9c8aff"),
  cHigh: hex("#e5dfff"),
};
const WATERCOLOR_STRENGTH = 0.5;
const STILL_FRAME_MS = 4000;   // the moment shown when motion is reduced

/** Swaps the CSS orb for the WebGL one, if the browser can draw it. */
export function initOrb(): void {
  const wrap = document.querySelector<HTMLElement>(".orb-wrap");
  if (!wrap) return;

  const canvas = document.createElement("canvas");
  canvas.className = "orb-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: true });
  if (!gl) return;   // keep the CSS orb

  const program = buildProgram(gl);
  if (!program) return;
  const draw = makeDrawer(gl, program, canvas);

  wrap.appendChild(canvas);
  wrap.classList.add("has-gl");
  runLoop(wrap, draw);
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("[orb] Shader did not compile; keeping the CSS orb:", gl.getShaderInfoLog(shader));
    return null;
  }
  return shader;
}

function buildProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("[orb] Shader program did not link; keeping the CSS orb:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  // one triangle that covers the whole canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.uniform1f(gl.getUniformLocation(program, "uWater"), WATERCOLOR_STRENGTH);
  for (const [name, colour] of Object.entries(PALETTE)) gl.uniform3fv(gl.getUniformLocation(program, name), colour);
  gl.clearColor(0, 0, 0, 0);
  return program;
}

/** Returns a function that draws the frame for a given time (ms, from performance.now()). */
function makeDrawer(gl: WebGLRenderingContext, program: WebGLProgram, canvas: HTMLCanvasElement): (now: number) => void {
  const uRes = gl.getUniformLocation(program, "uRes");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uLevel = gl.getUniformLocation(program, "uLevel");
  const start = performance.now();
  let level = 0;

  const resize = (): void => {
    const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
    if (canvas.width === size && canvas.height === size) return;
    canvas.width = canvas.height = size;
    gl.viewport(0, 0, size, size);
  };

  return (now) => {
    resize();
    const t = (now - start) / 1000;
    // ambient "breathing", smoothed
    level += (Math.sin(t * 2.0) * 0.1 + 0.1 - level) * 0.55;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, t);
    gl.uniform1f(uLevel, level);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

function runLoop(wrap: HTMLElement, draw: (now: number) => void): void {
  const start = performance.now();
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    draw(start + STILL_FRAME_MS);
    window.addEventListener("resize", () => draw(start + STILL_FRAME_MS));
    return;
  }

  let frame = 0;
  let onScreen = false;
  const loop = (now: number): void => {
    draw(now);
    frame = requestAnimationFrame(loop);
  };
  const sync = (): void => {
    const run = onScreen && !document.hidden;
    if (run && !frame) frame = requestAnimationFrame(loop);
    if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
  new IntersectionObserver(([entry]) => {
    onScreen = entry?.isIntersecting ?? false;
    sync();
  }).observe(wrap);
  document.addEventListener("visibilitychange", sync);
  draw(start);
}
