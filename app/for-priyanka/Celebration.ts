type ParticleShape = "rect" | "circle" | "star";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  color: string;
  shape: ParticleShape;
  life: number;
  maxLife: number;
  gravity: number;
  drag: number;
  sway: number;
  swaySpeed: number;
  phase: number;
};

const COLORS = [
  "#ffd58a",
  "#ffb36b",
  "#ff8fb5",
  "#ff9c7e",
  "#fff2d6",
  "#c9a7ff",
  "#8fd3ff",
  "#9fecd8",
];

const SHAPES: ParticleShape[] = ["rect", "rect", "rect", "circle", "star"];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pickColor() {
  return COLORS[Math.floor(Math.random() * COLORS.length)];
}

function drawStar(ctx: CanvasRenderingContext2D, radius: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    const r = i % 2 === 0 ? radius : radius * 0.36;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

export class Celebration {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];
  private raf = 0;
  private last = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private reduced = false;
  private mediaQuery: MediaQueryList | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  start() {
    this.ctx = this.canvas.getContext("2d");
    if (typeof window === "undefined") return;
    if (window.matchMedia) {
      this.mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.reduced = this.mediaQuery.matches;
      this.mediaQuery.addEventListener("change", this.onMotionChange);
    }
    window.addEventListener("resize", this.onResize);
    this.resize();
  }

  destroy() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    window.removeEventListener("resize", this.onResize);
    this.mediaQuery?.removeEventListener("change", this.onMotionChange);
    this.particles = [];
    this.ctx?.clearRect(0, 0, this.w, this.h);
  }

  private onMotionChange = (event: MediaQueryListEvent) => {
    this.reduced = event.matches;
    if (this.reduced) {
      this.particles = [];
      if (this.raf) cancelAnimationFrame(this.raf);
      this.raf = 0;
      this.last = 0;
      if (this.ctx) this.ctx.clearRect(0, 0, this.w, this.h);
    }
  };

  private onResize = () => this.resize();

  private resize() {
    if (!this.ctx) return;
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = Math.max(1, Math.round(this.w * this.dpr));
    this.canvas.height = Math.max(1, Math.round(this.h * this.dpr));
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  private spawn(particle: Partial<Particle> & { x: number; y: number; vx: number; vy: number }) {
    const maxLife = particle.maxLife ?? rand(1.6, 2.8);
    const shape = particle.shape ?? SHAPES[Math.floor(Math.random() * SHAPES.length)];
    const size = particle.size ?? (shape === "rect" ? rand(6, 11) : rand(4, 8));
    this.particles.push({
      x: particle.x,
      y: particle.y,
      vx: particle.vx,
      vy: particle.vy,
      rot: particle.rot ?? rand(0, Math.PI * 2),
      vr: particle.vr ?? rand(-7, 7),
      size,
      color: particle.color ?? pickColor(),
      shape,
      life: maxLife,
      maxLife,
      gravity: particle.gravity ?? this.h * 0.95,
      drag: particle.drag ?? 0.988,
      sway: particle.sway ?? rand(20, 80),
      swaySpeed: particle.swaySpeed ?? rand(1.2, 3.2),
      phase: particle.phase ?? rand(0, Math.PI * 2),
    });
  }

  celebrate() {
    if (this.reduced) return;
    const { w, h } = this;
    if (!w || !h) return;

    // left cannon
    for (let i = 0; i < 46; i++) {
      const angle = rand(-1.36, -0.68);
      const speed = h * rand(0.72, 1.26);
      this.spawn({
        x: rand(-16, 20),
        y: h * rand(0.8, 0.95),
        vx: Math.cos(angle) * speed * (w / Math.max(h, 1)) * 0.95 + rand(40, 180),
        vy: Math.sin(angle) * speed,
        maxLife: rand(2.2, 3.5),
        gravity: h * rand(0.85, 1.1),
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      });
    }

    // right cannon
    for (let i = 0; i < 46; i++) {
      const angle = rand(-1.36, -0.68);
      const speed = h * rand(0.72, 1.26);
      this.spawn({
        x: w + rand(-20, 16),
        y: h * rand(0.8, 0.95),
        vx: -Math.cos(angle) * speed * (w / Math.max(h, 1)) * 0.95 - rand(40, 180),
        vy: Math.sin(angle) * speed,
        maxLife: rand(2.2, 3.5),
        gravity: h * rand(0.85, 1.1),
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      });
    }

    // gentle sparkle drizzle from the top
    for (let i = 0; i < 18; i++) {
      this.spawn({
        x: rand(w * 0.12, w * 0.88),
        y: rand(-40, -8),
        vx: rand(-50, 50),
        vy: rand(80, 220),
        maxLife: rand(2.4, 3.6),
        gravity: h * 0.35,
        shape: Math.random() > 0.5 ? "circle" : "star",
        size: rand(4, 8),
        drag: 0.996,
        sway: rand(30, 90),
      });
    }

    this.ensureLoop();
  }

  pop(x: number, y: number) {
    if (this.reduced) return;
    if (!this.w || !this.h) return;
    const count = 34;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + rand(-0.28, 0.28);
      const speed = this.h * rand(0.18, 0.5);
      this.spawn({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - this.h * 0.12,
        maxLife: rand(0.9, 1.5),
        gravity: this.h * rand(0.7, 1),
        size: rand(4, 9),
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      });
    }
    this.ensureLoop();
  }

  private ensureLoop() {
    if (this.raf || this.reduced) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    this.raf = 0;
    const ctx = this.ctx;
    if (!ctx) return;
    const dt = this.last ? Math.min(0.034, (now - this.last) / 1000) : 0.016;
    this.last = now;
    ctx.clearRect(0, 0, this.w, this.h);

    const alive: Particle[] = [];
    for (const p of this.particles) {
      p.life -= dt;
      if (p.life <= 0) continue;
      p.vy += p.gravity * dt;
      const damp = Math.pow(p.drag, dt * 60);
      p.vx *= damp;
      p.vy *= damp;
      p.x += p.vx * dt + Math.sin(p.life * p.swaySpeed + p.phase) * p.sway * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      alive.push(p);
    }
    this.particles = alive;

    if (!this.particles.length) {
      this.last = 0;
      return;
    }

    for (const p of this.particles) {
      const fade = Math.min(1, p.life / (p.maxLife * 0.3));
      ctx.globalAlpha = Math.max(0, fade);
      ctx.fillStyle = p.color;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.shape === "rect") {
        const flutter = 0.35 + 0.65 * Math.abs(Math.cos(p.life * p.swaySpeed + p.phase));
        ctx.scale(1, flutter);
        ctx.fillRect(-p.size / 2, -p.size * 0.34, p.size, p.size * 0.68);
      } else if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawStar(ctx, p.size * 0.8);
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    this.raf = requestAnimationFrame(this.tick);
  };
}
