"use client";

import { useEffect, useMemo, useState } from "react";
import { venuesByLocation, type VenueCategory } from "@/lib/venues";

const INVITED_NAMES = ["piyu", "priyanka"];

type Answers = {
  date: string;
  period: string;
  location: string;
  venue: string;
  customVenue: string;
  foods: string[];
  customFood: string;
};

const periods = [
  { name: "Morning", icon: "🌅" },
  { name: "Afternoon", icon: "☀️" },
  { name: "Evening", icon: "🌇" },
  { name: "Late Night", icon: "🌙" },
];

const places = [
  { name: "Mira Road", icon: "🌊" },
  { name: "Andheri", icon: "🌆" },
  { name: "Bandra", icon: "✨" },
  { name: "Marine Drive", icon: "🌅" },
];

const foods = [
  { name: "Dosa", icon: "🥞" },
  { name: "Uthappa", icon: "🫓" },
  { name: "Biryani", icon: "🍛" },
  { name: "Sandwiches", icon: "🥪" },
  { name: "Salad", icon: "🥗" },
  { name: "Pav Bhaji", icon: "🍲" },
  { name: "Pizza", icon: "🍕" },
  { name: "Burger", icon: "🍔" },
];

const floaters = ["💗", "🤍", "✨", "💌", "🌷", "💕", "♡", "💖", "✨", "🩷"];
const confettiColors = ["#e85d86", "#ff9ebb", "#f7c8d8", "#d94d7b", "#ffd6a5", "#c8e7d5", "#f2b8c6"];

function todayISO() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function prettyDate(iso: string) {
  if (!iso) return "";
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [step, setStep] = useState(0);
  const [burstId, setBurstId] = useState(0);
  const [venueTab, setVenueTab] = useState<VenueCategory>("cafes");
  const [answers, setAnswers] = useState<Answers>({
    date: "",
    period: "",
    location: "",
    venue: "",
    customVenue: "",
    foods: [],
    customFood: "",
  });

  useEffect(() => {
    if (window.sessionStorage.getItem("piyu-unlocked") === "yes") setUnlocked(true);
  }, []);

  function celebrate() {
    setBurstId((id) => id + 1);
  }

  function unlock(e: React.FormEvent) {
    e.preventDefault();
    const enteredName = name.trim().toLowerCase();
    if (INVITED_NAMES.some((invited) => enteredName.includes(invited))) {
      window.sessionStorage.setItem("piyu-unlocked", "yes");
      setNameError("");
      setUnlocked(true);
      celebrate();
    } else {
      setNameError("Hmm… this letter has only one name on it. Try again? 🙈");
      setShaking(true);
      window.setTimeout(() => setShaking(false), 520);
    }
  }

  function toggleFood(food: string) {
    setAnswers((a) => ({
      ...a,
      foods: a.foods.includes(food) ? a.foods.filter((x) => x !== food) : [...a.foods, food],
    }));
  }

  function pickLocation(location: string) {
    setAnswers((a) =>
      a.location === location
        ? { ...a, location }
        : { ...a, location, venue: "", customVenue: "" }
    );
  }

  function finish() {
    if (answers.foods.length === 0 && !answers.customFood.trim()) return;
    setStep(6);
    celebrate();
  }

  function startOver() {
    setAnswers({
      date: "",
      period: "",
      location: "",
      venue: "",
      customVenue: "",
      foods: [],
      customFood: "",
    });
    setVenueTab("cafes");
    setStep(0);
  }

  const today = todayISO();
  const validDate = !!answers.date && answers.date >= today;
  const venueChoice = answers.customVenue.trim() || answers.venue;
  const venueOptions = venuesByLocation[answers.location]?.[venueTab] ?? [];
  const canContinue =
    step === 1
      ? validDate
      : step === 2
        ? !!answers.period
        : step === 3
          ? !!answers.location
          : step === 4
            ? !!venueChoice
            : step === 5
              ? answers.foods.length > 0 || answers.customFood.trim().length > 0
              : true;

  const foodList = [...answers.foods, answers.customFood.trim()].filter(Boolean).join(" · ");
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${venueChoice} ${answers.location} Mumbai`
  )}`;
  const whatsappText = encodeURIComponent(
    `It's a date! 💖\n\n🗓️ Date: ${prettyDate(answers.date)}\n🕰️ Time: ${answers.period}\n📍 Place: ${answers.location}\n✨ Venue: ${venueChoice}\n🍽️ Food: ${foodList}\n\nSee you there ❤️ — Piyu`
  );

  return (
    <main className="shell">
      <div className="glow glow1" />
      <div className="glow glow2" />
      <div className="floaters" aria-hidden="true">
        {floaters.map((heart, i) => (
          <span key={i} className={`floater f${i + 1}`}>
            {heart}
          </span>
        ))}
      </div>
      {burstId > 0 && <Burst key={burstId} />}

      <div className="topline">
        <span>♡</span> A LITTLE DATE INVITATION <span>♡</span>
      </div>

      <section className="panel">
        <div className="hearts" aria-hidden="true">
          ♥　♡　♥　♡　♥
        </div>

        {!unlocked && (
          <div className="content gate" key="gate">
            <div className="eyebrow">Sealed with a little pyaar</div>
            <div className={`envelope ${shaking ? "shake" : ""}`}>💌</div>
            <h1>
              A letter for someone special <span>🤍</span>
            </h1>
            <p className="lead">
              This invitation has exactly one name on it. Tell me who you are to open it…
            </p>
            <form onSubmit={unlock} className="form">
              <label className="sr-only" htmlFor="name">
                Your name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                maxLength={30}
                placeholder="Type your name…"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setNameError("");
                }}
                required
              />
              <button className="primary" disabled={!name.trim()}>
                Open my letter 💗
              </button>
            </form>
            {nameError && (
              <p className="error" role="status" aria-live="polite">
                {nameError}
              </p>
            )}
            <p className="hint">P.S. Some things are meant only for one person. 🌷</p>
          </div>
        )}

        {unlocked && step === 0 && (
          <div className="content" key="ask">
            <div className="eyebrow">Okay, it&apos;s really you. Officially asking… very nervously 😳</div>
            <h1>
              Hey SweetHeart! <span>❤️</span>
            </h1>
            <p className="lead">Will you go on a date with me?</p>
            <div className="big-heart">💗</div>
            <p className="muted">Sochna mat zyada… dono options mein YES hi hai. Hehe! 🙈</p>
            <div className="two-buttons">
              <button
                className="primary"
                onClick={() => {
                  celebrate();
                  setStep(1);
                }}
              >
                YES! 😍
              </button>
              <button
                className="primary alt"
                onClick={() => {
                  celebrate();
                  setStep(1);
                }}
              >
                YESSS! 💕
              </button>
            </div>
          </div>
        )}

        {unlocked && step === 1 && (
          <div className="content" key="step1">
            <StepHeader step={1} label="DATE" title="When are you free?" emoji="🗓️" />
            <p className="lead">Jo din tumhare liye perfect ho, woh choose karo.</p>
            <label className="fieldlabel" htmlFor="date">
              Our date could be…
            </label>
            <input
              id="date"
              className="dateinput"
              type="date"
              min={today}
              value={answers.date}
              onChange={(e) => setAnswers((a) => ({ ...a, date: e.target.value }))}
            />
            {answers.date && validDate && <p className="picked">💗 {prettyDate(answers.date)}</p>}
            {answers.date && !validDate && <p className="error">Aaj ya uske baad ka koi din choose karo 🌷</p>}
            <p className="hint">No pressure, Piyu. Pick a day that feels right.</p>
            <Nav onBack={() => setStep(0)} onNext={() => setStep(2)} disabled={!canContinue} />
          </div>
        )}

        {unlocked && step === 2 && (
          <div className="content" key="step2">
            <StepHeader step={2} label="TIME" title="What time works?" emoji="🌙" />
            <p className="lead">Tumhara favourite time, meri favourite company.</p>
            <div className="choice-grid">
              {periods.map((p) => (
                <button
                  key={p.name}
                  aria-pressed={answers.period === p.name}
                  className={`choice ${answers.period === p.name ? "selected" : ""}`}
                  onClick={() => setAnswers((a) => ({ ...a, period: p.name }))}
                >
                  <span>{p.icon}</span>
                  {p.name}
                </button>
              ))}
            </div>
            <Nav onBack={() => setStep(1)} onNext={() => setStep(3)} disabled={!canContinue} />
          </div>
        )}

        {unlocked && step === 3 && (
          <div className="content" key="step3">
            <StepHeader step={3} label="PLACE" title="Where shall we go?" emoji="📍" />
            <p className="lead">Location tum choose karo, memories hum banayenge.</p>
            <div className="choice-grid">
              {places.map((p) => (
                <button
                  key={p.name}
                  aria-pressed={answers.location === p.name}
                  className={`choice ${answers.location === p.name ? "selected" : ""}`}
                  onClick={() => pickLocation(p.name)}
                >
                  <span>{p.icon}</span>
                  {p.name}
                </button>
              ))}
            </div>
            <Nav onBack={() => setStep(2)} onNext={() => setStep(4)} disabled={!canContinue} />
          </div>
        )}

        {unlocked && step === 4 && (
          <div className="content" key="step4">
            <StepHeader step={4} label="VENUE" title="Cafe or restaurant?" emoji="☕" />
            <p className="lead">
              {answers.location} ke top cafes aur restaurants — choose one, ya apni jagah likh do.
            </p>
            <div className="venue-tabs" role="tablist" aria-label="Venue type">
              <button
                role="tab"
                aria-selected={venueTab === "cafes"}
                className={`vtab ${venueTab === "cafes" ? "active" : ""}`}
                onClick={() => setVenueTab("cafes")}
              >
                ☕ Cafes
              </button>
              <button
                role="tab"
                aria-selected={venueTab === "restaurants"}
                className={`vtab ${venueTab === "restaurants" ? "active" : ""}`}
                onClick={() => setVenueTab("restaurants")}
              >
                🍽️ Restaurants
              </button>
            </div>
            <div className="venue-list">
              {venueOptions.map((v) => (
                <button
                  key={v.name}
                  aria-pressed={answers.venue === v.name}
                  className={`venue ${answers.venue === v.name ? "selected" : ""}`}
                  onClick={() => setAnswers((a) => ({ ...a, venue: v.name, customVenue: "" }))}
                >
                  <span className="vtop">
                    <b className="vname">{v.name}</b>
                    <em className="vtag">{v.tag}</em>
                  </span>
                  <small>{v.vibe}</small>
                </button>
              ))}
            </div>
            <div className="customvenue">
              <label className="fieldlabel" htmlFor="customVenue">
                Or somewhere else?
              </label>
              <input
                id="customVenue"
                className="custom"
                maxLength={60}
                placeholder="Apni jagah ka naam likho… 💭"
                value={answers.customVenue}
                onChange={(e) =>
                  setAnswers((a) => ({
                    ...a,
                    venue: e.target.value.trim() ? "" : a.venue,
                    customVenue: e.target.value,
                  }))
                }
              />
            </div>
            {venueChoice && <p className="picked">💗 {venueChoice}</p>}
            <Nav onBack={() => setStep(3)} onNext={() => setStep(5)} disabled={!canContinue} />
          </div>
        )}

        {unlocked && step === 5 && (
          <div className="content" key="step5">
            <StepHeader step={5} label="FOOD" title="What are we eating?" emoji="😋" />
            <p className="lead">Date ka food tumhari marzi ka. Choose as many as you like!</p>
            <div className="food-grid">
              {foods.map((f) => (
                <button
                  key={f.name}
                  aria-pressed={answers.foods.includes(f.name)}
                  className={`food ${answers.foods.includes(f.name) ? "selected" : ""}`}
                  onClick={() => toggleFood(f.name)}
                >
                  <span>{f.icon}</span>
                  {f.name}
                  <small>{answers.foods.includes(f.name) ? "✓ Added" : "Tap to add"}</small>
                </button>
              ))}
            </div>
            <input
              className="custom"
              aria-label="Your special craving"
              maxLength={80}
              placeholder="Or tell me your special craving… 💭"
              value={answers.customFood}
              onChange={(e) => setAnswers((a) => ({ ...a, customFood: e.target.value }))}
            />
            <div className="nav">
              <button className="back" onClick={() => setStep(4)}>
                ← Back
              </button>
              <button className="primary" disabled={!canContinue} onClick={finish}>
                Finish my plan 💌
              </button>
            </div>
          </div>
        )}

        {unlocked && step === 6 && (
          <div className="content final" key="final">
            <div className="big-heart">💖</div>
            <div className="eyebrow">DATE PLAN READY</div>
            <h1>It&apos;s a date, Piyu! 🥹</h1>
            <p className="lead">Ab bas tum, main aur ek khoobsurat si yaad banani hai.</p>
            <div className="summary">
              <div className="sumrow">
                <span>🗓️</span>
                <div>
                  <small>DATE</small>
                  <b>{prettyDate(answers.date)}</b>
                </div>
              </div>
              <div className="sumrow">
                <span>🕰️</span>
                <div>
                  <small>TIME</small>
                  <b>{answers.period}</b>
                </div>
              </div>
              <div className="sumrow">
                <span>📍</span>
                <div>
                  <small>PLACE</small>
                  <b>{answers.location}</b>
                </div>
              </div>
              <div className="sumrow">
                <span>✨</span>
                <div>
                  <small>VENUE</small>
                  <b>{venueChoice}</b>
                  <a className="maplink" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                    Open in Maps ↗
                  </a>
                </div>
              </div>
              <div className="sumrow">
                <span>🍽️</span>
                <div>
                  <small>FOOD</small>
                  <b>{foodList}</b>
                </div>
              </div>
            </div>
            <a
              className="primary wa"
              href={`https://wa.me/?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send our date plan on WhatsApp 💌
            </a>
            <p className="hint">WhatsApp khulega — bas mera naam choose karna. 💕</p>
            <div className="finalnav">
              <button className="back" onClick={() => setStep(5)}>
                ← Edit my plan
              </button>
              <button className="linky" onClick={startOver}>
                Start over
              </button>
            </div>
            <p className="muted">Baaki surprises mere upar chhod do. ❤️</p>
          </div>
        )}
      </section>

      <footer>
        Made with a little extra pyaar <span>♥</span>
      </footer>
    </main>
  );
}

function StepHeader({ step, label, title, emoji }: { step: number; label: string; title: string; emoji: string }) {
  return (
    <>
      <div className="step">
        0{step} / 05 · {label}
      </div>
      <div className="track" aria-hidden="true">
        <i style={{ width: `${step * 20}%` }} />
      </div>
      <h1>
        {title} <span>{emoji}</span>
      </h1>
    </>
  );
}

function Nav({ onBack, onNext, disabled }: { onBack: () => void; onNext: () => void; disabled: boolean }) {
  return (
    <div className="nav">
      <button className="back" onClick={onBack}>
        ← Back
      </button>
      <button className="primary" disabled={disabled} onClick={onNext}>
        Continue 💗
      </button>
    </div>
  );
}

function Burst() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        left: `${Math.random() * 100}%`,
        width: 6 + Math.random() * 7,
        height: 9 + Math.random() * 9,
        color: confettiColors[i % confettiColors.length],
        delay: `${Math.random() * 0.35}s`,
        duration: `${1.1 + Math.random() * 0.9}s`,
        drift: `${(Math.random() - 0.5) * 220}px`,
        spin: `${Math.random() * 720 - 360}deg`,
        round: Math.random() > 0.55,
      })),
    []
  );

  return (
    <div className="burst" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          style={
            {
              left: p.left,
              width: p.width,
              height: p.height,
              background: p.color,
              animationDelay: p.delay,
              animationDuration: p.duration,
              borderRadius: p.round ? "50%" : "3px",
              "--drift": p.drift,
              "--spin": p.spin,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
