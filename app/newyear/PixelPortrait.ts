export type PixelGrid = {
  cols: number;
  rows: number;
  rgb: Uint8ClampedArray;
};

export type PixelCrop = {
  x: number;
  y: number;
  size: number;
};

export type PixelRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type PixelFraming = PixelCrop | PixelRect;

export type RevealMode = "intro" | "reveal" | "instant";

type RGB = readonly [number, number, number];

export const PIXEL_COLS = 84;
export const PIXEL_ROWS = 105;

const FLICKER_MS = 95;
const FLASH_MS = 90;
const FRAME_MS = 32;

const BRIGHT_PALETTE: readonly RGB[] = [
  [255, 61, 139],
  [255, 210, 63],
  [61, 220, 255],
  [255, 122, 61],
  [176, 107, 255],
  [77, 255, 136],
  [255, 92, 214],
  [255, 240, 90],
  [61, 255, 208],
  [255, 82, 82],
  [132, 148, 255],
  [255, 170, 220],
];

const SPARKLE_COLORS: readonly RGB[] = [
  [255, 255, 255],
  [255, 236, 150],
  [255, 150, 205],
  [150, 240, 255],
  [190, 255, 170],
  [255, 210, 120],
];

type Sparkle = {
  x: number;
  y: number;
  color: RGB;
  period: number;
  phase: number;
  strength: number;
  big: boolean;
};

function hashCell(x: number, y: number, seed = 0) {
  let h =
    Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  switch (max) {
    case r:
      h = (g - b) / d + (g < b ? 6 : 0);
      break;
    case g:
      h = (b - r) / d + 2;
      break;
    default:
      h = (r - g) / d + 4;
  }
  return [h / 6, s, l];
}

function hueToRgb(p: number, q: number, t: number) {
  let tt = t;
  if (tt < 0) tt += 1;
  if (tt > 1) tt -= 1;
  if (tt < 1 / 6) return p + (q - p) * 6 * tt;
  if (tt < 1 / 2) return q;
  if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
  return p;
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) return [l, l, l];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [hueToRgb(p, q, h + 1 / 3), hueToRgb(p, q, h), hueToRgb(p, q, h - 1 / 3)];
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

// Natural vivid grade: keeps faces clear and true-to-life while every dot
// stays colorful, with soft violet shadows and warm highlights.
function gradeColor(r8: number, g8: number, b8: number): [number, number, number] {
  let r = r8 / 255;
  let g = g8 / 255;
  let b = b8 / 255;

  let [h, s, l] = rgbToHsl(r, g, b);
  s = Math.min(0.9, s * 1.18 + 0.05);
  l = Math.pow(l, 0.88);
  l = Math.min(0.97, Math.max(0.04, 0.5 + (l - 0.5) * 1.06));

  const shadowMix = (1 - Math.min(1, l * 1.7)) * 0.09;
  const highMix = Math.max(0, (l - 0.72) / 0.28) * 0.06;
  const [sr, sg, sb] = hslToRgb(0.72, 0.58, 0.32);
  r += (sr - r) * shadowMix * 0.35;
  g += (sg - g) * shadowMix * 0.35;
  b += (sb - b) * shadowMix * 0.35;
  r += (1.0 - r) * highMix * 0.35;
  g += (0.88 - g) * highMix * 0.35;
  b += (0.62 - b) * highMix * 0.35;

  [h, s, l] = rgbToHsl(r, g, b);
  s = Math.min(0.9, s * 1.04 + 0.02);
  [r, g, b] = hslToRgb(h, s, l);

  const toByte = (v: number) => Math.min(255, Math.max(0, Math.round(v * 255)));
  return [toByte(r), toByte(g), toByte(b)];
}

function smoothGrid(
  src: Float32Array,
  cols: number,
  rows: number
): Float32Array {
  const out = new Float32Array(src.length);
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let wsum = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = Math.min(cols - 1, Math.max(0, x + dx));
          const ny = Math.min(rows - 1, Math.max(0, y + dy));
          const weight =
            dx === 0 && dy === 0 ? 0.8 : dx === 0 || dy === 0 ? 0.045 : 0.01;
          const p = (ny * cols + nx) * 3;
          r += src[p] * weight;
          g += src[p + 1] * weight;
          b += src[p + 2] * weight;
          wsum += weight;
        }
      }
      const o = (y * cols + x) * 3;
      out[o] = r / wsum;
      out[o + 1] = g / wsum;
      out[o + 2] = b / wsum;
    }
  }
  return out;
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

export async function createPixelGrid(
  src: string,
  framing?: PixelFraming,
  cols = PIXEL_COLS,
  rows = PIXEL_ROWS
): Promise<PixelGrid> {
  const img = await loadImage(src);

  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (framing) {
    sx = framing.x * img.naturalWidth;
    sy = framing.y * img.naturalHeight;
    if ("w" in framing) {
      sw = framing.w * img.naturalWidth;
      sh = framing.h * img.naturalHeight;
    } else {
      sw = framing.size * img.naturalWidth;
      sh = framing.size * img.naturalHeight;
    }
  }
  const srcAspect = sw / sh;
  const dstAspect = cols / rows;
  if (srcAspect > dstAspect) {
    const w = sh * dstAspect;
    sx += (sw - w) / 2;
    sw = w;
  } else if (srcAspect < dstAspect) {
    const h = sw / dstAspect;
    sy += (sh - h) / 2;
    sh = h;
  }

  const big = document.createElement("canvas");
  big.width = cols * 3;
  big.height = rows * 3;
  const bigCtx = big.getContext("2d");
  if (!bigCtx) throw new Error("Canvas 2D is unavailable");
  bigCtx.imageSmoothingEnabled = true;
  bigCtx.imageSmoothingQuality = "high";
  bigCtx.drawImage(img, sx, sy, sw, sh, 0, 0, big.width, big.height);

  const small = document.createElement("canvas");
  small.width = cols;
  small.height = rows;
  const smallCtx = small.getContext("2d", { willReadFrequently: true });
  if (!smallCtx) throw new Error("Canvas 2D is unavailable");
  smallCtx.imageSmoothingEnabled = true;
  smallCtx.imageSmoothingQuality = "high";
  smallCtx.drawImage(big, 0, 0, cols, rows);

  const source = smallCtx.getImageData(0, 0, cols, rows).data;
  const raw = new Float32Array(cols * rows * 3);
  for (let i = 0, p = 0, q = 0; i < cols * rows; i++, p += 4, q += 3) {
    raw[q] = source[p];
    raw[q + 1] = source[p + 1];
    raw[q + 2] = source[p + 2];
  }

  const smoothed = smoothGrid(raw, cols, rows);
  const rgb = new Uint8ClampedArray(cols * rows * 3);
  for (let i = 0, q = 0; i < cols * rows; i++, q += 3) {
    const [r, g, b] = gradeColor(smoothed[q], smoothed[q + 1], smoothed[q + 2]);
    rgb[q] = r;
    rgb[q + 1] = g;
    rgb[q + 2] = b;
  }
  return { cols, rows, rgb };
}

export function drawGridToCanvas(canvas: HTMLCanvasElement, grid: PixelGrid) {
  const { cols, rows, rgb } = grid;
  if (canvas.width !== cols) canvas.width = cols;
  if (canvas.height !== rows) canvas.height = rows;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const image = ctx.createImageData(cols, rows);
  const data = image.data;
  for (let i = 0, q = 0, p = 0; i < cols * rows; i++, q += 3, p += 4) {
    data[p] = rgb[q];
    data[p + 1] = rgb[q + 1];
    data[p + 2] = rgb[q + 2];
    data[p + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

export class PixelPortraitEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly lowCanvas: HTMLCanvasElement;
  private readonly lowCtx: CanvasRenderingContext2D;
  private cols = PIXEL_COLS;
  private rows = PIXEL_ROWS;
  private count = PIXEL_COLS * PIXEL_ROWS;
  private frame!: ImageData;
  private waveDelay!: Float32Array;
  private radialDelay!: Float32Array;
  private sparkles: Sparkle[] = [];
  private readonly reduced: boolean;
  private grid: PixelGrid | null = null;
  private revealMode: "wave" | "burst" | "none" = "none";
  private revealStart = 0;
  private revealSpread = 1400;
  private scatterMs = 0;
  private rafId = 0;
  private lastDraw = 0;
  private running = false;
  private resizeObserver: ResizeObserver | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D is unavailable");
    this.ctx = ctx;

    this.lowCanvas = document.createElement("canvas");
    this.lowCanvas.width = this.cols;
    this.lowCanvas.height = this.rows;
    const lowCtx = this.lowCanvas.getContext("2d");
    if (!lowCtx) throw new Error("Canvas 2D is unavailable");
    this.lowCtx = lowCtx;

    this.setupBuffers(PIXEL_COLS, PIXEL_ROWS);
    this.syncBackingSize();

    this.reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(() => this.handleResize());
      this.resizeObserver.observe(this.canvas);
    }
    document.addEventListener("visibilitychange", this.handleVisibility);
    window.addEventListener("resize", this.handleResize);
  }

  private setupBuffers(cols: number, rows: number) {
    this.cols = cols;
    this.rows = rows;
    this.count = cols * rows;
    if (this.lowCanvas.width !== cols) this.lowCanvas.width = cols;
    if (this.lowCanvas.height !== rows) this.lowCanvas.height = rows;
    this.frame = this.lowCtx.createImageData(cols, rows);
    for (let i = 3; i < this.frame.data.length; i += 4) this.frame.data[i] = 255;
    this.waveDelay = new Float32Array(this.count);
    this.radialDelay = new Float32Array(this.count);
    const safeCols = Math.max(1, cols - 1);
    const safeRows = Math.max(1, rows - 1);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x;
        const nx = x / safeCols;
        const ny = y / safeRows;
        const noise = hashCell(x, y, 5);
        this.waveDelay[i] = clamp01((nx * 0.58 + ny * 0.42) * 0.72 + noise * 0.28);
      }
    }
  }

  private syncBackingSize() {
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    const cssWidth = this.canvas.clientWidth || this.cols * 3;
    const target = cssWidth * dpr;
    const scale = Math.max(2, Math.min(32, Math.round(target / this.cols)));
    const width = this.cols * scale;
    const height = this.rows * scale;
    if (this.canvas.width !== width) this.canvas.width = width;
    if (this.canvas.height !== height) this.canvas.height = height;
    this.ctx.imageSmoothingEnabled = false;
  }

  private handleResize = () => {
    this.syncBackingSize();
    if (this.grid && !this.running) this.renderFrame(performance.now(), true);
  };

  private buildSparkles(grid: PixelGrid) {
    const { cols, rows, rgb } = grid;
    const ringX = Math.ceil(cols * 0.13);
    const ringY = Math.ceil(rows * 0.1);
    const candidates: Array<{ x: number; y: number; score: number }> = [];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const onEdge = x < ringX || x >= cols - ringX || y < ringY || y >= rows - ringY;
        if (!onEdge) continue;
        const p = (y * cols + x) * 3;
        const lum = (0.299 * rgb[p] + 0.587 * rgb[p + 1] + 0.114 * rgb[p + 2]) / 255;
        if (lum < 0.62) continue;
        candidates.push({ x, y, score: hashCell(x, y, 91) });
      }
    }
    candidates.sort((a, b) => b.score - a.score);
    const picked = candidates.slice(0, cols > rows ? 16 : 10);
    this.sparkles = picked.map((spot, k) => ({
      x: spot.x,
      y: spot.y,
      color: SPARKLE_COLORS[Math.floor(hashCell(k, 3, 77) * SPARKLE_COLORS.length)],
      period: 2.2 + hashCell(k, 4, 77) * 2.2,
      phase: hashCell(k, 5, 77) * 4,
      strength: 0.65 + hashCell(k, 6, 77) * 0.35,
      big: hashCell(k, 7, 77) > 0.72,
    }));
  }

  setPhoto(grid: PixelGrid, mode: RevealMode = "reveal") {
    if (grid.cols !== this.cols || grid.rows !== this.rows) {
      this.setupBuffers(grid.cols, grid.rows);
    }
    this.grid = grid;
    this.buildSparkles(grid);
    this.syncBackingSize();
    if (mode === "instant" || this.reduced) {
      this.revealMode = "none";
      this.running = false;
      this.cancelLoop();
      this.renderFrame(performance.now(), true);
      return;
    }
    this.revealMode = "wave";
    this.revealSpread = mode === "intro" ? 1350 : 1050;
    this.scatterMs = mode === "intro" ? 650 : 550;
    this.beginReveal();
  }

  burst(origin?: { x: number; y: number }) {
    if (!this.grid) return;
    if (this.reduced) {
      this.revealMode = "none";
      this.running = false;
      this.cancelLoop();
      this.renderFrame(performance.now(), true);
      return;
    }
    const ox = origin ? clamp01(origin.x) * (this.cols - 1) : (this.cols - 1) / 2;
    const oy = origin ? clamp01(origin.y) * (this.rows - 1) : (this.rows - 1) / 2;
    const maxD =
      Math.hypot(Math.max(ox, this.cols - 1 - ox), Math.max(oy, this.rows - 1 - oy)) || 1;
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        const i = y * this.cols + x;
        const d = Math.hypot(x - ox, y - oy) / maxD;
        this.radialDelay[i] = clamp01(d * 0.7 + hashCell(x, y, 23) * 0.3);
      }
    }
    this.revealMode = "burst";
    this.revealSpread = 720;
    this.scatterMs = 0;
    this.beginReveal();
  }

  destroy() {
    this.running = false;
    this.cancelLoop();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    document.removeEventListener("visibilitychange", this.handleVisibility);
    window.removeEventListener("resize", this.handleResize);
  }

  private beginReveal() {
    this.revealStart = performance.now();
    this.lastDraw = 0;
    this.running = true;
    if (!document.hidden) this.schedule();
  }

  private schedule() {
    if (this.rafId) return;
    this.rafId = requestAnimationFrame(this.tick);
  }

  private cancelLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private handleVisibility = () => {
    if (document.hidden) {
      this.cancelLoop();
    } else if (this.running) {
      this.schedule();
    }
  };

  private tick = (now: number) => {
    this.rafId = 0;
    if (!this.running || !this.grid) return;
    if (now - this.lastDraw >= FRAME_MS) {
      this.lastDraw = now;
      this.renderFrame(now, false);
    }
    if (this.running && !document.hidden) this.schedule();
  };

  private renderFrame(now: number, finalOnly: boolean) {
    const grid = this.grid;
    if (!grid) return;
    const { cols, rows, count, frame } = this;
    const out = frame.data;
    const { rgb } = grid;
    const rawElapsed = finalOnly ? Number.POSITIVE_INFINITY : now - this.revealStart;
    const scatter = this.scatterMs;
    const elapsed = rawElapsed - scatter;
    const spread = this.revealSpread;
    const delays = this.revealMode === "burst" ? this.radialDelay : this.waveDelay;
    const revealing = !finalOnly && rawElapsed < scatter + spread + FLASH_MS;
    const flickerTick = Math.floor(now / FLICKER_MS);

    for (let i = 0; i < count; i++) {
      const p = i * 4;
      let r = rgb[i * 3];
      let g = rgb[i * 3 + 1];
      let b = rgb[i * 3 + 2];

      if (revealing) {
        if (rawElapsed < scatter || elapsed < delays[i] * spread) {
          const x = i % cols;
          const y = (i / cols) | 0;
          const pick = Math.floor(hashCell(x, y, flickerTick + 1) * BRIGHT_PALETTE.length);
          const color = BRIGHT_PALETTE[pick];
          const dim = 0.55 + hashCell(x + 7, y + 3, flickerTick) * 0.45;
          out[p] = color[0] * dim;
          out[p + 1] = color[1] * dim;
          out[p + 2] = color[2] * dim;
          continue;
        }
        const start = delays[i] * spread;
        if (elapsed - start < FLASH_MS) {
          const k = 0.35 + (1 - (elapsed - start) / FLASH_MS) * 0.65;
          out[p] = r + (255 - r) * k;
          out[p + 1] = g + (250 - g) * k;
          out[p + 2] = b + (220 - b) * k;
          continue;
        }
      }

      out[p] = r;
      out[p + 1] = g;
      out[p + 2] = b;
    }

    if (!revealing && !finalOnly) this.applySparkles(now);
    this.lowCtx.putImageData(frame, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.drawImage(this.lowCanvas, 0, 0, this.canvas.width, this.canvas.height);
  }

  private applySparkles(now: number) {
    const out = this.frame.data;
    for (const s of this.sparkles) {
      const cycle = (now / 1000 + s.phase) / s.period;
      const f = cycle - Math.floor(cycle);
      if (f > 0.28) continue;
      const p = Math.sin((f / 0.28) * Math.PI) * s.strength;
      if (p <= 0.01) continue;
      this.blend(s.x, s.y, s.color, p);
      const arm = p * 0.55;
      if (s.x > 0) this.blend(s.x - 1, s.y, s.color, arm);
      if (s.x < this.cols - 1) this.blend(s.x + 1, s.y, s.color, arm);
      if (s.y > 0) this.blend(s.x, s.y - 1, s.color, arm);
      if (s.y < this.rows - 1) this.blend(s.x, s.y + 1, s.color, arm);
      if (s.big) {
        const diag = p * 0.3;
        if (s.x > 0 && s.y > 0) this.blend(s.x - 1, s.y - 1, s.color, diag);
        if (s.x < this.cols - 1 && s.y > 0) this.blend(s.x + 1, s.y - 1, s.color, diag);
        if (s.x > 0 && s.y < this.rows - 1) this.blend(s.x - 1, s.y + 1, s.color, diag);
        if (s.x < this.cols - 1 && s.y < this.rows - 1)
          this.blend(s.x + 1, s.y + 1, s.color, diag);
      }
    }
  }

  private blend(x: number, y: number, color: RGB, k: number) {
    const p = (y * this.cols + x) * 4;
    const out = this.frame.data;
    out[p] += (color[0] - out[p]) * k;
    out[p + 1] += (color[1] - out[p + 1]) * k;
    out[p + 2] += (color[2] - out[p + 2]) * k;
  }
}
