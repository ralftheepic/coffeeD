"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { birthdayConfig } from "@/lib/birthday";

const { name, sender, gate, hero, letter, us, gallery, coupons, closing } = birthdayConfig;

const birthdayColors = [
  "#e85d86",
  "#ff9ebb",
  "#f7c8d8",
  "#ffd166",
  "#c8b6ff",
  "#b8e0d2",
  "#ffd6a5",
  "#f9a8d4",
];

const floaters = ["🎈", "🎀", "✨", "🎂", "💗", "🌟", "🩷", "🎉", "💝", "🌸"];

const candleCenter = 115;
const candleRows = [
  { count: 10, spread: 154.8, bottom: 120, row: "back" },
  { count: 9, spread: 137.6, bottom: 108, row: "mid" },
  { count: 10, spread: 171, bottom: 96, row: "front" },
] as const;

const candleCount = candleRows.reduce((total, row) => total + row.count, 0);
let candleOrder = -1;
const candlePositions = candleRows.flatMap((row) =>
  Array.from({ length: row.count }, (_, i) => {
    candleOrder += 1;
    const step = row.spread / (row.count - 1);
    return {
      x: candleCenter - row.spread / 2 + step * i,
      bottom: row.bottom,
      row: row.row,
      flameDelay: `${(-((candleOrder * 0.37) % 1.1)).toFixed(2)}s`,
      flameDuration: `${(1 + ((candleOrder * 7) % 5) * 0.08).toFixed(2)}s`,
      smokeDelay: `${((candleOrder % 9) * 0.04).toFixed(2)}s`,
    };
  })
);

function fill(text: string) {
  return text.replaceAll("{name}", name).replaceAll("{sender}", sender);
}

export default function BirthdayClient() {
  const [opened, setOpened] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [redeemed, setRedeemed] = useState<number[]>([]);
  const [burstId, setBurstId] = useState(0);

  function celebrate() {
    setBurstId((id) => id + 1);
  }

  function openGift() {
    if (opened) return;
    setOpened(true);
    celebrate();
  }

  function blowCandles() {
    if (!candlesLit) return;
    setCandlesLit(false);
    celebrate();
  }

  function toggleCoupon(index: number) {
    setRedeemed((list) =>
      list.includes(index) ? list.filter((i) => i !== index) : [...list, index]
    );
  }

  return (
    <main className={`bd-shell ${opened ? "is-open" : ""}`}>
      <div className="glow glow1" />
      <div className="glow glow2" />
      <div className="floaters" aria-hidden="true">
        {floaters.map((item, i) => (
          <span key={i} className={`floater f${i + 1}`}>
            {item}
          </span>
        ))}
      </div>
      {burstId > 0 && <Burst key={burstId} />}

      <div className="bd-topline">♡ A LITTLE BIRTHDAY SURPRISE ♡</div>

      {!opened ? (
        <section className="bd-card bd-gate">
          <div className="bd-eyebrow">{gate.eyebrow}</div>
          <button
            type="button"
            className="bd-gift"
            onClick={openGift}
            aria-label="Unwrap your birthday surprise"
          >
            🎁
          </button>
          <h1>
            {gate.title} <span>{name}</span> 🤍
          </h1>
          <p className="bd-lead">{fill(gate.lead)}</p>
          <button type="button" className="primary bd-mainbtn" onClick={openGift}>
            {gate.button}
          </button>
          <p className="bd-hint">{gate.hint}</p>
        </section>
      ) : (
        <div className="bd-stack">
          <section className="bd-card bd-hero">
            <div className="bd-eyebrow">{hero.eyebrow}</div>
            <h1>
              {hero.title},<br />
              <span>{name}</span>! 🎂
            </h1>
            <p className="bd-script">{hero.subtitle}</p>
            <button
              type="button"
              className={`bd-cake ${candlesLit ? "lit" : "out"}`}
              onClick={blowCandles}
              disabled={!candlesLit}
              aria-label={
                candlesLit
                  ? `Blow out the ${candleCount} birthday candles`
                  : "Birthday candles are blown out"
              }
            >
              {candlePositions.map((candle, i) => (
                <span
                  key={i}
                  className={`bd-candle ${candle.row}`}
                  style={
                    {
                      left: `${candle.x}px`,
                      bottom: `${candle.bottom}px`,
                      "--flame-delay": candle.flameDelay,
                      "--flame-duration": candle.flameDuration,
                      "--smoke-delay": candle.smokeDelay,
                    } as React.CSSProperties
                  }
                  aria-hidden="true"
                >
                  <i className="bd-flame" />
                </span>
              ))}
              <span className="bd-cake-top" aria-hidden="true" />
              <span className="bd-cake-body" aria-hidden="true" />
              <span className="bd-plate" aria-hidden="true" />
            </button>
            {candlesLit ? (
              <button type="button" className="primary bd-mainbtn" onClick={blowCandles}>
                {hero.wishPrompt}
              </button>
            ) : (
              <p className="bd-wish" role="status" aria-live="polite">
                {fill(hero.wishDone)}
              </p>
            )}
            <p className="bd-lead bd-hero-note">{fill(hero.note)}</p>
          </section>

          <section className="bd-card bd-letter">
            <div className="bd-eyebrow">{letter.eyebrow}</div>
            <h2>{fill(letter.title)}</h2>
            <div className="bd-letter-body">
              {letter.paragraphs.map((paragraph, i) => (
                <p key={i}>{fill(paragraph)}</p>
              ))}
            </div>
            <p className="bd-signoff">
              <span className="bd-signoff-fill">
                {fill(letter.signoff)}
                <input
                  type="text"
                  className="bd-blank"
                  aria-label="Fill in the blank"
                  maxLength={24}
                  autoComplete="off"
                  spellCheck={false}
                />
              </span>
              <br />
              <span className="bd-signoff-name">{sender} 💗</span>
            </p>
          </section>

          <section className="bd-card bd-us">
            <div className="bd-eyebrow">{us.eyebrow}</div>
            <h2>{fill(us.title)}</h2>
            <div className="bd-us-stage">
              <Image
                src={us.src}
                alt={us.alt}
                width={us.width}
                height={us.height}
                sizes="(max-width: 640px) 88vw, 560px"
                className="bd-us-photo"
              />
            </div>
            <div className="bd-us-message">
              {us.message.map((line, i) => (
                <p key={i}>{fill(line)}</p>
              ))}
            </div>
          </section>

          <section className="bd-card bd-gallery">
            <div className="bd-eyebrow">{gallery.eyebrow}</div>
            <h2>{fill(gallery.title)}</h2>
            <p className="bd-card-note">{fill(gallery.note)}</p>
            <div className="bd-polaroids">
              {gallery.photos.map((photo) => (
                <figure key={photo.src} className="bd-polaroid">
                  <div className="bd-photo-wrap">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={1080}
                      height={1350}
                      sizes="(max-width: 640px) 42vw, 170px"
                      className="bd-photo"
                    />
                  </div>
                  <figcaption>{fill(photo.caption)}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section className="bd-card bd-coupons">
            <div className="bd-eyebrow">{coupons.eyebrow}</div>
            <h2>{fill(coupons.title)}</h2>
            <p className="bd-card-note">{fill(coupons.note)}</p>
            <div className="bd-coupon-grid">
              {coupons.items.map((coupon, i) => {
                const isRedeemed = redeemed.includes(i);
                return (
                  <button
                    key={coupon.title}
                    type="button"
                    aria-pressed={isRedeemed}
                    className={`bd-coupon ${isRedeemed ? "redeemed" : ""}`}
                    onClick={() => toggleCoupon(i)}
                  >
                    <span className="bd-coupon-top">
                      <span className="bd-coupon-emoji" aria-hidden="true">
                        {coupon.emoji}
                      </span>
                      <span className="bd-coupon-text">
                        <b>{fill(coupon.title)}</b>
                        <small>{fill(coupon.detail)}</small>
                      </span>
                    </span>
                    <span className="bd-coupon-foot">
                      {isRedeemed ? (
                        <span className="bd-stamp">Redeemed with love 💗</span>
                      ) : (
                        <span className="bd-coupon-note">Tap to redeem 💌</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="bd-card bd-closing">
            <div className="bd-closing-heart" aria-hidden="true">
              💖
            </div>
            <h2>{fill(closing.title)}</h2>
            <p className="bd-script">{fill(closing.note)}</p>
            <a className="bd-ps" href="/">
              {fill(closing.ps)}
            </a>
          </section>
        </div>
      )}

      <footer className="bd-footer">
        Made with a little extra pyaar <span>♥</span>
      </footer>
    </main>
  );
}

function Burst() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 38 }, (_, i) => ({
        left: `${Math.random() * 100}%`,
        width: 6 + Math.random() * 7,
        height: 9 + Math.random() * 9,
        color: birthdayColors[i % birthdayColors.length],
        delay: `${Math.random() * 0.35}s`,
        duration: `${1.2 + Math.random() * 1}s`,
        drift: `${(Math.random() - 0.5) * 240}px`,
        spin: `${Math.random() * 720 - 360}deg`,
        round: Math.random() > 0.55,
      })),
    []
  );

  return (
    <div className="bd-burst" aria-hidden="true">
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
              "--drift": piece.drift,
              "--spin": piece.spin,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
