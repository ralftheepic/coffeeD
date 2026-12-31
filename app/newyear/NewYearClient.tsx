"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { newYearConfig } from "@/lib/newyear";
import {
  PIXEL_COLS,
  PIXEL_ROWS,
  PixelPortraitEngine,
  createPixelGrid,
  drawGridToCanvas,
  type PixelGrid,
  type RevealMode,
} from "./PixelPortrait";

const { name, sender, year, photos, wishes } = newYearConfig;

const DESKTOP_QUERY = "(min-width: 900px)";
const FULLSCREEN_ROWS = 96;
const AUTO_CYCLE_MS = 6000;

const STAR_COLORS = [
  "#ff5ca8",
  "#ffd84d",
  "#5ce1ff",
  "#b07bff",
  "#7dffb2",
  "#ff9a5c",
  "#ffffff",
];

const CONFETTI_COLORS = [
  "#ff4fa3",
  "#ffd84d",
  "#5ce1ff",
  "#b07bff",
  "#7dffb2",
  "#ff9a5c",
  "#ff7ac2",
  "#ffffff",
];

function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const STARS = Array.from({ length: 36 }, (_, i) => ({
  left: `${(seeded(i + 1) * 100).toFixed(2)}%`,
  top: `${(seeded(i + 51) * 100).toFixed(2)}%`,
  size: 3 + Math.round(seeded(i + 101) * 2) * 2,
  color: STAR_COLORS[Math.floor(seeded(i + 151) * STAR_COLORS.length)],
  duration: `${(2.6 + seeded(i + 201) * 3.6).toFixed(2)}s`,
  delay: `${(-seeded(i + 251) * 6).toFixed(2)}s`,
  diamond: seeded(i + 301) > 0.58,
}));

type Clock =
  | { status: "pending" }
  | { status: "counting"; days: number; hours: number; minutes: number; seconds: number }
  | { status: "arrived" };

const pad = (value: number) => String(value).padStart(2, "0");

function fill(text: string) {
  return text
    .replaceAll("{name}", name)
    .replaceAll("{sender}", sender)
    .replaceAll("{year}", String(year));
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getClock(target: number): Clock {
  const diff = target - Date.now();
  if (diff <= 0) return { status: "arrived" };
  const total = Math.floor(diff / 1000);
  return {
    status: "counting",
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export default function NewYearClient() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<PixelPortraitEngine | null>(null);
  const gridPromisesRef = useRef<Partial<Record<number, Promise<PixelGrid>>>>({});
  const gridsRef = useRef<Partial<Record<number, PixelGrid>>>({});
  const widePromisesRef = useRef<{
    key: string;
    byIndex: Partial<Record<number, Promise<PixelGrid>>>;
  }>({ key: "", byIndex: {} });
  const activeIndexRef = useRef(0);
  const lastTapRef = useRef(0);
  const renderedRef = useRef<{ index: number; dims: string } | null>(null);
  const initialBurstDoneRef = useRef(false);

  const [grids, setGrids] = useState<Partial<Record<number, PixelGrid>>>({});
  const [isWide, setIsWide] = useState(false);
  const [wideDims, setWideDims] = useState<{ cols: number; rows: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageLoading, setStageLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [wishIndex, setWishIndex] = useState(0);
  const [burstId, setBurstId] = useState(0);
  const [cycleReset, setCycleReset] = useState(0);
  const [clock, setClock] = useState<Clock>({ status: "pending" });

  const ensureGrid = useCallback((index: number): Promise<PixelGrid> => {
    const cache = gridPromisesRef.current;
    const existing = cache[index];
    if (existing) return existing;
    const promise = createPixelGrid(photos[index].src, photos[index].crop)
      .then((grid) => {
        gridsRef.current[index] = grid;
        setGrids({ ...gridsRef.current });
        return grid;
      })
      .catch((error) => {
        delete cache[index];
        throw error;
      });
    cache[index] = promise;
    return promise;
  }, []);

  const ensureWideGrid = useCallback(
    (index: number, cols: number, rows: number): Promise<PixelGrid> => {
      const key = `${cols}x${rows}`;
      if (widePromisesRef.current.key !== key) {
        widePromisesRef.current = { key, byIndex: {} };
      }
      const cache = widePromisesRef.current.byIndex;
      const existing = cache[index];
      if (existing) return existing;
      const photo = photos[index];
      const promise = createPixelGrid(photo.src, photo.wide ?? photo.crop, cols, rows).catch(
        (error) => {
          if (widePromisesRef.current.key === key) delete cache[index];
          throw error;
        }
      );
      cache[index] = promise;
      return promise;
    },
    []
  );

  const computeWideDims = useCallback(() => {
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const rows = FULLSCREEN_ROWS;
    return { cols: Math.max(48, Math.round(rows * aspect)), rows };
  }, []);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const apply = () => setIsWide(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!isWide) {
      setWideDims(null);
      return;
    }
    const applyDims = () => {
      const next = computeWideDims();
      setWideDims((prev) =>
        prev && prev.cols === next.cols && prev.rows === next.rows ? prev : next
      );
    };
    applyDims();
    let timer = 0;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(applyDims, 160);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [isWide, computeWideDims]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let engine: PixelPortraitEngine;
    try {
      engine = new PixelPortraitEngine(canvas);
    } catch {
      setLoadError(true);
      setStageLoading(false);
      return;
    }
    engineRef.current = engine;
    return () => {
      engine.destroy();
      if (engineRef.current === engine) engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    if (isWide && !wideDims) return;
    const wide = isWide ? wideDims : null;
    const dimsKey = wide ? `${wide.cols}x${wide.rows}` : "small";
    setStageLoading(true);
    setLoadError(false);
    const load = wide
      ? ensureWideGrid(activeIndex, wide.cols, wide.rows)
      : ensureGrid(activeIndex);
    load
      .then((grid) => {
        if (cancelled || activeIndexRef.current !== activeIndex) return;
        const engine = engineRef.current;
        if (!engine) {
          setStageLoading(false);
          return;
        }
        const prev = renderedRef.current;
        let mode: RevealMode = "reveal";
        if (!prev) mode = "intro";
        else if (prev.index === activeIndex && prev.dims !== dimsKey) mode = "instant";
        renderedRef.current = { index: activeIndex, dims: dimsKey };
        engine.setPhoto(grid, mode);
        setStageLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setStageLoading(false);
        setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [activeIndex, isWide, wideDims, ensureGrid, ensureWideGrid]);

  useEffect(() => {
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      for (let i = 0; i < photos.length; i++) {
        if (cancelled) return;
        if (i === 0) continue;
        try {
          await ensureGrid(i);
        } catch {
          // Prefetch errors are retried when the photo is selected.
        }
      }
    }, 400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [ensureGrid]);

  useEffect(() => {
    if (!isWide || !wideDims) return;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      for (let i = 0; i < photos.length; i++) {
        if (cancelled) return;
        if (i === activeIndexRef.current) continue;
        try {
          await ensureWideGrid(i, wideDims.cols, wideDims.rows);
        } catch {
          // Prefetch errors are retried when the photo is selected.
        }
      }
    }, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [isWide, wideDims, ensureWideGrid]);

  useEffect(() => {
    if (stageLoading || loadError || activeIndex !== 0) return;
    if (initialBurstDoneRef.current) return;
    if (prefersReducedMotion()) {
      initialBurstDoneRef.current = true;
      return;
    }
    const timer = window.setTimeout(() => {
      if (initialBurstDoneRef.current) return;
      initialBurstDoneRef.current = true;
      setBurstId((id) => id + 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [stageLoading, loadError, activeIndex]);

  useEffect(() => {
    if (stageLoading || loadError || photos.length < 2) return;
    if (prefersReducedMotion()) return;
    const timer = window.setTimeout(() => {
      const next = (activeIndexRef.current + 1) % photos.length;
      activeIndexRef.current = next;
      setActiveIndex(next);
      setWishIndex((index) => (index + 1) % wishes.length);
      setBurstId((id) => id + 1);
    }, AUTO_CYCLE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, stageLoading, loadError, cycleReset]);

  useEffect(() => {
    const target = new Date(year, 0, 1, 0, 0, 0, 0).getTime();
    const update = () => setClock(getClock(target));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  function rotateWish() {
    setWishIndex((index) => (index + 1) % wishes.length);
  }

  function selectPhoto(index: number) {
    if (index === activeIndexRef.current) return;
    activeIndexRef.current = index;
    setActiveIndex(index);
    rotateWish();
    if (!prefersReducedMotion()) setBurstId((id) => id + 1);
  }

  function handlePortraitTap(event: React.MouseEvent<HTMLButtonElement>) {
    const now = performance.now();
    if (now - lastTapRef.current < 550) return;
    lastTapRef.current = now;
    const engine = engineRef.current;
    if (!engine) return;
    let origin: { x: number; y: number } | undefined;
    const canvas = canvasRef.current;
    if (event.detail > 0 && canvas) {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        origin = {
          x: (event.clientX - rect.left) / rect.width,
          y: (event.clientY - rect.top) / rect.height,
        };
      }
    }
    engine.burst(origin);
    rotateWish();
    setCycleReset((value) => value + 1);
    if (!prefersReducedMotion()) setBurstId((id) => id + 1);
  }

  const activePhoto = photos[activeIndex];
  const maskCols = isWide && wideDims ? wideDims.cols : PIXEL_COLS;
  const maskRows = isWide && wideDims ? wideDims.rows : PIXEL_ROWS;
  const counting = clock.status === "counting" ? clock : null;
  const clockUnits = [
    { key: "days", label: "DAYS", value: counting ? pad(counting.days) : "--" },
    { key: "hours", label: "HRS", value: counting ? pad(counting.hours) : "--" },
    { key: "minutes", label: "MIN", value: counting ? pad(counting.minutes) : "--" },
    { key: "seconds", label: "SEC", value: counting ? pad(counting.seconds) : "--" },
  ];

  return (
    <main className="ny-shell">
      <div className="ny-aurora ny-aurora1" aria-hidden="true" />
      <div className="ny-aurora ny-aurora2" aria-hidden="true" />
      <div className="ny-aurora ny-aurora3" aria-hidden="true" />
      <div className="ny-aurora ny-aurora4" aria-hidden="true" />
      <div className="ny-sky" aria-hidden="true">
        {STARS.map((star, i) => (
          <span
            key={i}
            className={`ny-star ${star.diamond ? "is-diamond" : ""}`}
            style={
              {
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                background: star.color,
                "--ny-star-color": star.color,
                "--ny-star-dur": star.duration,
                "--ny-star-delay": star.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      {burstId > 0 && <Burst key={burstId} />}

      <div className="ny-topline">
        <span aria-hidden="true">✦</span> A LITTLE NEW YEAR WISH <span aria-hidden="true">✦</span>
      </div>

      <section className="ny-card">
        <p className="ny-eyebrow">
          <span aria-hidden="true">✦</span> {newYearConfig.eyebrow} <span aria-hidden="true">✦</span>
        </p>
        <h1 className="ny-title">
          <span className="ny-title-top">{newYearConfig.titleTop}</span>
          <span className="ny-title-name">
            <span className="ny-title-star" aria-hidden="true">
              ✦
            </span>
            <span className="ny-title-word">{name}</span>
            <span className="ny-title-star" aria-hidden="true">
              ✦
            </span>
          </span>
        </h1>
        <p className="ny-year-badge">
          <span aria-hidden="true">✦</span> {year} <span aria-hidden="true">✦</span>
        </p>
        <p className="ny-script">{fill(newYearConfig.subtitle)}</p>

        <div className="ny-portrait-wrap">
          <button
            type="button"
            className="ny-portrait"
            onClick={handlePortraitTap}
            disabled={stageLoading || loadError}
            aria-label={`Pixel portrait of ${name}, ${activePhoto.alt}. Tap to make the pixels sparkle.`}
          >
            <span className="ny-frame-wrap">
              <span className="ny-frame">
                <span
                  className="ny-screen"
                  style={
                    {
                      "--ny-cols": maskCols,
                      "--ny-rows": maskRows,
                    } as React.CSSProperties
                  }
                >
                  <canvas
                    ref={canvasRef}
                    className="ny-canvas"
                    width={PIXEL_COLS}
                    height={PIXEL_ROWS}
                    aria-hidden="true"
                  />
                  <span className="ny-dot-mask" aria-hidden="true" />
                  {stageLoading && !loadError && (
                    <span className="ny-loading" aria-hidden="true">
                      <span>LOADING PIXELS</span>
                      <i className="ny-loading-bar" />
                    </span>
                  )}
                  {loadError && (
                    <span className="ny-loading ny-loading-error" role="status">
                      This photo is playing hide &amp; seek… refresh once? 🙈
                    </span>
                  )}
                </span>
              </span>
              <span className="ny-spark ny-spark1" aria-hidden="true" />
              <span className="ny-spark ny-spark2" aria-hidden="true" />
              <span className="ny-spark ny-spark3" aria-hidden="true" />
              <span className="ny-spark ny-spark4" aria-hidden="true" />
              <span className="ny-spark ny-spark5" aria-hidden="true" />
            </span>
            <span className="ny-photo-count" aria-hidden="true">
              <span>✦</span> {pad(activeIndex + 1)} / {pad(photos.length)} <span>✦</span>
            </span>
            <span className="ny-tap-hint">
              <span aria-hidden="true">✦</span> {newYearConfig.tapHint}{" "}
              <span aria-hidden="true">✦</span>
            </span>
          </button>
        </div>

        <div className="ny-wish-wrap" aria-live="polite">
          <p className="ny-wish" key={wishIndex}>
            {fill(wishes[wishIndex])}
          </p>
        </div>

        <div className="ny-thumbs" role="group" aria-label="Choose a pixel portrait">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              className={`ny-thumb ${activeIndex === i ? "is-active" : ""}`}
              aria-pressed={activeIndex === i}
              aria-label={`Show photo ${i + 1} of ${photos.length}: ${photo.caption}`}
              title={photo.caption}
              onClick={() => selectPhoto(i)}
            >
              <PhotoThumb grid={grids[i]} />
            </button>
          ))}
        </div>

        <div className="ny-countdown" role="timer" aria-live="off">
          <span className="sr-only">
            {clock.status === "arrived"
              ? fill(newYearConfig.arrivedTitle)
              : `${newYearConfig.countdownLabel} ${year}`}
          </span>
          {clock.status === "arrived" ? (
            <div className="ny-arrived">
              <p className="ny-arrived-title">
                <span aria-hidden="true">✦</span> {fill(newYearConfig.arrivedTitle)}{" "}
                <span aria-hidden="true">✦</span>
              </p>
              <p className="ny-arrived-note">{fill(newYearConfig.arrivedNote)}</p>
            </div>
          ) : (
            <>
              <p className="ny-count-label" aria-hidden="true">
                {newYearConfig.countdownLabel} <span>{year}</span>
              </p>
              <div className="ny-clock" aria-hidden="true">
                {clockUnits.map((unit) => (
                  <div key={unit.key} className={`ny-unit ny-unit-${unit.key}`}>
                    <b>{unit.value}</b>
                    <small>{unit.label}</small>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="ny-signoff">
          {newYearConfig.signoff} <span className="ny-signoff-name">{sender} 💗</span>
        </p>
      </section>

      <footer className="ny-footer">
        {newYearConfig.footer} <span aria-hidden="true">♥</span>
      </footer>
    </main>
  );
}

function PhotoThumb({ grid }: { grid?: PixelGrid }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (!ref.current || !grid) return;
    drawGridToCanvas(ref.current, grid);
  }, [grid]);
  if (!grid) return <span className="ny-thumb-blank" aria-hidden="true" />;
  return (
    <canvas
      ref={ref}
      width={PIXEL_COLS}
      height={PIXEL_ROWS}
      className="ny-thumb-canvas"
      aria-hidden="true"
    />
  );
}

function Burst() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: `${Math.random() * 100}%`,
        width: 6 + Math.random() * 7,
        height: 9 + Math.random() * 9,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        delay: `${Math.random() * 0.3}s`,
        duration: `${1.2 + Math.random() * 1}s`,
        drift: `${(Math.random() - 0.5) * 240}px`,
        spin: `${Math.random() * 720 - 360}deg`,
        round: Math.random() > 0.55,
      })),
    []
  );

  return (
    <div className="ny-burst" aria-hidden="true">
      {pieces.map((piece, i) => (
        <span
          key={i}
          style={
            {
              left: piece.left,
              width: piece.width,
              height: piece.height,
              background: piece.color,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              borderRadius: piece.round ? "50%" : "3px",
              "--ny-drift": piece.drift,
              "--ny-spin": piece.spin,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
