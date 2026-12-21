"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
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

const numberCandles = [
  {
    digit: "2",
    path: "M 13 36 C 13 10 55 8 55 36 C 55 56 36 68 17 84 L 55 84",
  },
  {
    digit: "9",
    path: "M 55 33 C 55 11 13 11 13 33 C 13 55 55 55 55 33 Z M 55 33 C 55 52 54 70 49 84",
  },
] as const;

const galleryTilts = [-2.4, 1.8, -1.2, 2.2, -1.6];

type GallerySnapshot = {
  stageHeight: number;
  centers: { x: number; y: number }[];
};

function getStackPose(index: number, total: number) {
  const offset = index - (total - 1) / 2;
  const even = index % 2 === 0;
  return {
    x: offset * 4 + (even ? -3 : 3),
    y: offset * -3 + (even ? 3 : -3),
    rotate: offset * 5 + (even ? -2 : 2),
    zIndex: total - index,
  };
}

function fill(text: string) {
  return text.replaceAll("{name}", name).replaceAll("{sender}", sender);
}

export default function BirthdayClient() {
  const [opened, setOpened] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [redeemed, setRedeemed] = useState<number[]>([]);
  const [burstId, setBurstId] = useState(0);
  const [galleryRevealed, setGalleryRevealed] = useState(false);
  const [galleryDealing, setGalleryDealing] = useState(false);
  const [flippedPhoto, setFlippedPhoto] = useState<number | null>(null);
  const galleryStageRef = useRef<HTMLDivElement>(null);
  const polaroidRefs = useRef<(HTMLElement | null)[]>([]);
  const gallerySnapshot = useRef<GallerySnapshot | null>(null);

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

  function togglePhotoFlip(index: number) {
    if (!galleryRevealed || galleryDealing) return;
    setFlippedPhoto((current) => (current === index ? null : index));
  }

  function revealGallery() {
    if (galleryRevealed) return;
    const stage = galleryStageRef.current;
    const cards = polaroidRefs.current
      .slice(0, gallery.photos.length)
      .filter((card): card is HTMLElement => card !== null);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!stage || reduceMotion || cards.length !== gallery.photos.length) {
      setGalleryRevealed(true);
      return;
    }

    gallerySnapshot.current = {
      stageHeight: stage.getBoundingClientRect().height,
      centers: cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      }),
    };
    setGalleryDealing(true);
    setGalleryRevealed(true);
  }

  useLayoutEffect(() => {
    if (!galleryRevealed) return;
    const snapshot = gallerySnapshot.current;
    if (!snapshot) return;

    const stage = galleryStageRef.current;
    const cards = polaroidRefs.current
      .slice(0, gallery.photos.length)
      .filter((card): card is HTMLElement => card !== null);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!stage || reduceMotion || cards.length !== gallery.photos.length) {
      gallerySnapshot.current = null;
      setGalleryDealing(false);
      return;
    }

    const targetStageHeight = stage.getBoundingClientRect().height;
    const animations: Animation[] = [];
    let cancelled = false;

    animations.push(
      stage.animate(
        [{ height: `${snapshot.stageHeight}px` }, { height: `${targetStageHeight}px` }],
        { duration: 960, easing: "cubic-bezier(.2,.72,.25,1)" }
      )
    );

    cards.forEach((card, i) => {
      const pose = getStackPose(i, cards.length);
      const rect = card.getBoundingClientRect();
      const dx = snapshot.centers[i].x - (rect.left + rect.width / 2);
      const dy = snapshot.centers[i].y - (rect.top + rect.height / 2);
      const finalTilt = galleryTilts[i % galleryTilts.length];
      const direction = i % 2 === 0 ? 1 : -1;
      const endRotate = finalTilt + direction * 360;
      const midRotate = pose.rotate + (endRotate - pose.rotate) * 0.58;
      const lift = 22 + (i % 3) * 8;

      animations.push(
        card.animate(
          [
            {
              transform: `translate(${dx}px, ${dy}px) rotate(${pose.rotate}deg) scale(.97)`,
              offset: 0,
            },
            {
              transform: `translate(${dx * 0.42}px, ${dy * 0.42 - lift}px) rotate(${midRotate}deg) scale(1.05)`,
              offset: 0.55,
            },
            {
              transform: `translate(0px, 0px) rotate(${endRotate}deg) scale(1)`,
              offset: 1,
            },
          ],
          {
            duration: 960 + (i % 3) * 70,
            delay: i * 70,
            easing: "cubic-bezier(.2,.72,.25,1)",
            fill: "both",
          }
        )
      );
    });

    Promise.all(animations.map((animation) => animation.finished.catch(() => undefined))).then(
      () => {
        if (cancelled) return;
        gallerySnapshot.current = null;
        animations.forEach((animation) => animation.cancel());
        setGalleryDealing(false);
      }
    );

    return () => {
      cancelled = true;
      animations.forEach((animation) => animation.cancel());
    };
  }, [galleryRevealed]);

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
                  ? "Blow out the number candles 29"
                  : "The number candles 29 are blown out"
              }
            >
              <span className="bd-number-candles" aria-hidden="true">
                {numberCandles.map(({ digit, path }) => (
                  <span key={digit} className={`bd-digit-candle d${digit}`}>
                    <i className="bd-flame" />
                    <svg className="bd-digit-svg" viewBox="0 0 68 94" focusable="false">
                      <defs>
                        <linearGradient id={`wax-${digit}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#fff7fa" />
                          <stop offset="0.45" stopColor="#ffd0e0" />
                          <stop offset="1" stopColor="#ff92b6" />
                        </linearGradient>
                        <pattern
                          id={`stripes-${digit}`}
                          width="8"
                          height="8"
                          patternUnits="userSpaceOnUse"
                          patternTransform="rotate(-35)"
                        >
                          <rect width="4" height="8" fill="#ef7aa3" fillOpacity="0.55" />
                        </pattern>
                      </defs>
                      <path className="bd-digit-outline" d={path} />
                      <path className="bd-digit-wax" d={path} stroke={`url(#wax-${digit})`} />
                      <path
                        className="bd-digit-stripes"
                        d={path}
                        stroke={`url(#stripes-${digit})`}
                      />
                    </svg>
                  </span>
                ))}
              </span>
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
            <div className="bd-polaroids-stage" ref={galleryStageRef}>
              <div
                id="bd-gallery-deck"
                className={`bd-polaroids ${galleryRevealed ? "is-grid" : "is-stacked"} ${
                  galleryDealing ? "is-dealing" : ""
                }`}
              >
                {gallery.photos.map((photo, i) => {
                  const pose = getStackPose(i, gallery.photos.length);
                  const isFlipped = flippedPhoto === i;
                  return (
                    <figure
                      key={photo.src}
                      ref={(node) => {
                        polaroidRefs.current[i] = node;
                      }}
                      className={`bd-polaroid ${isFlipped ? "is-flipped" : ""}`}
                      style={
                        {
                          "--tilt": `${galleryTilts[i % galleryTilts.length]}deg`,
                          "--stack-x": `${pose.x}px`,
                          "--stack-y": `${pose.y}px`,
                          "--stack-rot": `${pose.rotate}deg`,
                          zIndex: galleryRevealed ? undefined : pose.zIndex,
                        } as React.CSSProperties
                      }
                    >
                      <button
                        type="button"
                        className="bd-polaroid-flip"
                        onClick={() => togglePhotoFlip(i)}
                        disabled={!galleryRevealed || galleryDealing}
                        aria-pressed={isFlipped}
                        aria-label={
                          isFlipped
                            ? "Flip card back to see the photo"
                            : "Flip card to read the shayari"
                        }
                      >
                        <span
                          className="bd-polaroid-face bd-polaroid-front"
                          aria-hidden={isFlipped}
                        >
                          <span className="bd-photo-wrap">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              width={1080}
                              height={1350}
                              sizes="(max-width: 640px) 42vw, 170px"
                              className="bd-photo"
                            />
                          </span>
                          <span className="bd-polaroid-caption">{fill(photo.caption)}</span>
                        </span>
                        <span
                          className="bd-polaroid-face bd-polaroid-back"
                          lang="hi"
                          aria-hidden={!isFlipped}
                        >
                          <span className="bd-shayari-mark" aria-hidden="true">
                            ❝
                          </span>
                          <span className="bd-shayari">
                            {photo.shayari.map((line, lineIndex) => (
                              <span key={lineIndex} className="bd-shayari-line">
                                {fill(line)}
                              </span>
                            ))}
                          </span>
                          <span className="bd-shayari-hint" aria-hidden="true">
                            वापस पलटने के लिए टैप करें
                          </span>
                        </span>
                      </button>
                    </figure>
                  );
                })}
              </div>
              {!galleryRevealed && (
                <button
                  type="button"
                  className="bd-gallery-trigger"
                  onClick={revealGallery}
                  aria-label={gallery.revealLabel}
                  aria-controls="bd-gallery-deck"
                >
                  <span className="bd-gallery-hint">{fill(gallery.revealHint)}</span>
                </button>
              )}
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
