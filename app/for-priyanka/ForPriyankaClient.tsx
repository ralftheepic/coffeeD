"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";
import { forPriyankaConfig } from "@/lib/forPriyanka";
import { Celebration } from "./Celebration";
import { BeachArt, CafeCups, PromiseIcon, RingArt, StarField } from "./Decor";

type SectionId = "cover" | "new-year" | "sunday" | "cafe" | "future" | "closing";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "new-year", label: "The wish" },
  { id: "sunday", label: "That Sunday" },
  { id: "cafe", label: "The beginning" },
  { id: "future", label: "Our future" },
  { id: "closing", label: "Here's to us" },
];

const SECTION_IDS: SectionId[] = [
  "cover",
  "new-year",
  "sunday",
  "cafe",
  "future",
  "closing",
];

function fill(text: string) {
  return text
    .replace(/\{name\}/g, forPriyankaConfig.name)
    .replace(/\{sender\}/g, forPriyankaConfig.sender)
    .replace(/\{year\}/g, String(forPriyankaConfig.year));
}

function delay(ms: number) {
  return { "--d": `${ms}ms` } as CSSProperties;
}

function scrollToSection(id: SectionId) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

function ArrowDown() {
  return (
    <svg className="fp-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 3v13M4.5 10.5 10 16l5.5-5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Ornament() {
  return (
    <div className="fp-ornament" aria-hidden="true">
      <span />
      <i>✦</i>
      <span />
    </div>
  );
}

type ReplyBoxProps = {
  id: string;
  label: string;
  placeholder: string;
  buttonLabel: string;
  hint: string;
  note: string;
  onNoteChange: (value: string) => void;
  href: string;
};

function ReplyBox({
  id,
  label,
  placeholder,
  buttonLabel,
  hint,
  note,
  onNoteChange,
  href,
}: ReplyBoxProps) {
  return (
    <div className="fp-reply">
      <label className="fp-reply-label" htmlFor={id}>
        {label}
      </label>
      <textarea
        id={id}
        className="fp-reply-input"
        rows={3}
        maxLength={600}
        placeholder={placeholder}
        value={note}
        onChange={(event) => onNoteChange(event.target.value)}
      />
      <a
        className="fp-btn fp-btn-gold fp-reply-send"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>{buttonLabel}</span>
      </a>
      <p className="fp-reply-hint">{hint}</p>
    </div>
  );
}

export default function ForPriyankaClient() {
  const config = forPriyankaConfig;
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const celebrationRef = useRef<Celebration | null>(null);

  const [activeSection, setActiveSection] = useState<SectionId>("cover");
  const [proposalAnswered, setProposalAnswered] = useState(false);
  const [readyAnswered, setReadyAnswered] = useState(false);
  const [note, setNote] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const celebration = new Celebration(canvas);
    celebration.start();
    celebrationRef.current = celebration;
    return () => {
      celebration.destroy();
      celebrationRef.current = null;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      const line = window.innerHeight * 0.42;
      let current: SectionId = "cover";
      const sections = rootRef.current?.querySelectorAll<HTMLElement>("[data-section]");
      if (sections) {
        for (const section of Array.from(sections)) {
          const id = section.dataset.section as SectionId | undefined;
          if (id && SECTION_IDS.includes(id) && section.getBoundingClientRect().top <= line) {
            current = id;
          }
        }
      }
      setActiveSection((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (id: SectionId) => {
    scrollToSection(id);
  };

  const openWish = () => {
    celebrationRef.current?.celebrate();
    goTo("new-year");
  };

  const handleProposalYes = (event: MouseEvent<HTMLButtonElement>) => {
    setProposalAnswered(true);
    celebrationRef.current?.pop(event.clientX, event.clientY);
    celebrationRef.current?.celebrate();
  };

  const handleReadyYes = (event: MouseEvent<HTMLButtonElement>) => {
    setReadyAnswered(true);
    celebrationRef.current?.pop(event.clientX, event.clientY);
    celebrationRef.current?.celebrate();
  };

  const handleReplay = () => {
    setProposalAnswered(false);
    setReadyAnswered(false);
    setNote("");
    goTo("cover");
  };

  const whatsappLink = (lines: string[]) => {
    const trimmedNote = note.trim();
    const body = [
      ...lines,
      ...(trimmedNote ? ["", `📝 ${trimmedNote}`] : []),
      "",
      `— ${config.name} 💌`,
    ].join("\n");
    const number = config.whatsappNumber.replace(/\D/g, "");
    return `https://wa.me/${number}?text=${encodeURIComponent(body)}`;
  };

  return (
    <main className="fp-root" ref={rootRef}>
      <div className="fp-progress" aria-hidden="true">
        <div className="fp-progress-bar" ref={progressRef} />
      </div>

      <nav className="fp-rail" aria-label="Chapters">
        {NAV_ITEMS.map((item) => {
          const active = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`fp-rail-link${active ? " is-active" : ""}`}
              aria-label={item.label}
              aria-current={active ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault();
                goTo(item.id);
              }}
            >
              <span className="fp-rail-dot" aria-hidden="true" />
              <span className="fp-rail-label">{item.label}</span>
            </a>
          );
        })}
      </nav>

      <canvas className="fp-canvas" ref={canvasRef} aria-hidden="true" />

      <section
        className="fp-section fp-cover"
        id="cover"
        data-section="cover"
        aria-labelledby="fp-cover-title"
      >
        <div className="fp-cover-frame" aria-hidden="true" />
        <StarField count={54} seed={11} />
        <div className="fp-cover-glow" aria-hidden="true" />

        <div className="fp-cover-inner">
          <p className="fp-eyebrow fp-reveal" data-reveal>
            {fill(config.cover.kicker)}
          </p>
          <p className="fp-cover-script fp-reveal" data-reveal style={delay(90)}>
            {fill(config.cover.script)}
          </p>
          <h1
            id="fp-cover-title"
            className="fp-cover-name fp-reveal"
            data-reveal
            style={delay(160)}
          >
            {fill(config.cover.name)}
          </h1>
          <div className="fp-reveal" data-reveal style={delay(240)}>
            <Ornament />
          </div>
          <p className="fp-cover-subtitle fp-reveal" data-reveal style={delay(310)}>
            {fill(config.cover.subtitle)}
          </p>
          <div className="fp-cover-cta-wrap fp-reveal" data-reveal style={delay(390)}>
            <button type="button" className="fp-btn fp-btn-gold fp-cover-cta" onClick={openWish}>
              <span>{fill(config.cover.cta)}</span>
              <ArrowDown />
            </button>
          </div>
          <p className="fp-cover-hint fp-reveal" data-reveal style={delay(470)}>
            {fill(config.cover.hint)}
          </p>
        </div>

        <div className="fp-scroll-cue" aria-hidden="true">
          <span />
        </div>
      </section>

      <section
        className="fp-section fp-hero"
        id="new-year"
        data-section="new-year"
        aria-labelledby="fp-hero-title"
      >
        <StarField count={34} seed={29} />
        <span className="fp-watermark" aria-hidden="true">
          {config.year}
        </span>
        <div className="fp-hero-glow" aria-hidden="true" />

        <div className="fp-section-inner fp-hero-inner">
          <p className="fp-eyebrow fp-reveal" data-reveal>
            {fill(config.hero.kicker)}
          </p>
          <h2
            id="fp-hero-title"
            className="fp-hero-title fp-reveal"
            data-reveal
            style={delay(90)}
          >
            <span className="fp-hero-greeting">{fill(config.hero.greeting)}</span>
            <span className="fp-hero-name">{fill(config.hero.name)}</span>
            <span className="fp-hero-sparkle" aria-hidden="true">
              ✦
            </span>
          </h2>
          <p className="fp-hero-line fp-reveal" data-reveal style={delay(190)}>
            {fill(config.hero.line)}
          </p>
          <div className="fp-reveal" data-reveal style={delay(260)}>
            <Ornament />
          </div>
          <div className="fp-reveal" data-reveal style={delay(330)}>
            <button
              type="button"
              className="fp-btn fp-btn-ghost"
              onClick={() => goTo("sunday")}
            >
              <span>{fill(config.hero.cta)}</span>
              <ArrowDown />
            </button>
          </div>
        </div>
      </section>

      <section
        className="fp-section fp-sunday"
        id="sunday"
        data-section="sunday"
        aria-labelledby="fp-sunday-title"
      >
        <div className="fp-sunday-aura" aria-hidden="true" />
        <div className="fp-section-inner">
          <header className="fp-section-head fp-sunday-head">
            <p className="fp-eyebrow fp-reveal" data-reveal>
              {fill(config.sunday.kicker)}
            </p>
            <h2
              id="fp-sunday-title"
              className="fp-title fp-reveal"
              data-reveal
              style={delay(80)}
            >
              {fill(config.sunday.title)}
            </h2>
          </header>

          <div className="fp-sunday-grid">
            <div className="fp-sunday-story">
              {config.sunday.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="fp-story-p fp-reveal"
                  data-reveal
                  style={delay(130 + index * 110)}
                >
                  {fill(paragraph)}
                </p>
              ))}
            </div>

            <aside className="fp-sunday-aside" aria-label="That Sunday's memories">
              <figure className="fp-ticket fp-reveal" data-reveal style={delay(180)}>
                <div className="fp-ticket-main">
                  <span className="fp-ticket-label">{fill(config.sunday.ticket.label)}</span>
                  <p className="fp-ticket-meta">{fill(config.sunday.ticket.meta)}</p>
                  <p className="fp-ticket-note">{fill(config.sunday.ticket.note)}</p>
                </div>
                <div className="fp-ticket-stub" aria-hidden="true">
                  <span className="fp-ticket-stub-label">Admit two</span>
                  <span className="fp-ticket-stub-heart">♥</span>
                  <span className="fp-ticket-stub-hours">09 hrs</span>
                </div>
              </figure>

              <figure className="fp-beach fp-reveal" data-reveal style={delay(270)}>
                <div className="fp-beach-media">
                  <BeachArt />
                </div>
                <figcaption className="fp-beach-caption">
                  <span className="fp-beach-caption-heart" aria-hidden="true">
                    ♥
                  </span>
                  <span>{fill(config.sunday.beachTag)}</span>
                </figcaption>
              </figure>
            </aside>
          </div>

          <div className="fp-proposal fp-reveal" data-reveal style={delay(60)}>
            <div className="fp-proposal-glow" aria-hidden="true" />
            <RingArt className="fp-proposal-ring" />

            {!proposalAnswered ? (
              <>
                <p className="fp-proposal-lead">{fill(config.sunday.proposal.lead)}</p>
                <h3 className="fp-proposal-question">
                  {fill(config.sunday.proposal.question)}
                </h3>
                <p className="fp-proposal-note">{fill(config.sunday.proposal.note)}</p>
                <button
                  type="button"
                  className="fp-btn fp-btn-gold fp-btn-big fp-proposal-yes"
                  onClick={handleProposalYes}
                >
                  <span>{fill(config.sunday.proposal.yes)}</span>
                </button>
              </>
            ) : (
              <div className="fp-answer fp-answer-proposal">
                <p className="fp-answer-title" role="status">
                  {fill(config.sunday.proposal.answer)}
                </p>
                <p className="fp-answer-note">{fill(config.sunday.proposal.answerNote)}</p>
                <ReplyBox
                  id="fp-proposal-note"
                  label={fill(config.reply.label)}
                  placeholder={fill(config.reply.placeholder)}
                  buttonLabel={fill(config.reply.button)}
                  hint={fill(config.reply.hint)}
                  note={note}
                  onNoteChange={setNote}
                  href={whatsappLink([fill(config.reply.proposalYes)])}
                />
                <button
                  type="button"
                  className="fp-btn fp-btn-ghost"
                  onClick={() => goTo("future")}
                >
                  <span>{fill(config.sunday.proposal.answerCta)}</span>
                  <ArrowDown />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        className="fp-section fp-cafe"
        id="cafe"
        data-section="cafe"
        aria-labelledby="fp-cafe-title"
      >
        <div className="fp-cafe-aura" aria-hidden="true" />
        <div className="fp-section-inner">
          <header className="fp-section-head fp-cafe-head">
            <p className="fp-eyebrow fp-reveal" data-reveal>
              {fill(config.cafe.kicker)}
            </p>
            <h2
              id="fp-cafe-title"
              className="fp-title fp-reveal"
              data-reveal
              style={delay(80)}
            >
              {fill(config.cafe.title)}
            </h2>
          </header>

          <div className="fp-cafe-grid">
            <div className="fp-cafe-visual fp-reveal" data-reveal style={delay(140)}>
              <div className="fp-cafe-frame" aria-hidden="true">
                <span className="fp-cafe-lamp" />
                <span className="fp-cafe-window-line" />
                <CafeCups className="fp-cafe-cups-art" />
              </div>
              <span className="fp-cafe-stamp">{fill(config.cafe.stamp)}</span>
            </div>

            <div className="fp-cafe-story">
              {config.cafe.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph.slice(0, 28)}
                  className="fp-story-p fp-reveal"
                  data-reveal
                  style={delay(160 + index * 110)}
                >
                  {fill(paragraph)}
                </p>
              ))}
            </div>
          </div>

          <blockquote className="fp-promise-card fp-reveal" data-reveal style={delay(120)}>
            <span className="fp-promise-mark" aria-hidden="true">
              “
            </span>
            <p className="fp-promise-title">{fill(config.cafe.promiseTitle)}</p>
            <p className="fp-promise-text">{fill(config.cafe.promise)}</p>
          </blockquote>
        </div>
      </section>

      <section
        className="fp-section fp-future"
        id="future"
        data-section="future"
        aria-labelledby="fp-future-title"
      >
        <StarField count={32} seed={47} />
        <div className="fp-future-aura" aria-hidden="true" />
        <div className="fp-section-inner">
          <header className="fp-section-head fp-section-head-center">
            <p className="fp-eyebrow fp-reveal" data-reveal>
              {fill(config.future.kicker)}
            </p>
            <h2
              id="fp-future-title"
              className="fp-title fp-reveal"
              data-reveal
              style={delay(80)}
            >
              {fill(config.future.title)}
            </h2>
            <p className="fp-subtitle fp-reveal" data-reveal style={delay(150)}>
              {fill(config.future.subtitle)}
            </p>
          </header>

          <div className="fp-promises">
            {config.future.cards.map((card, index) => (
              <article
                key={card.title}
                className={`fp-promise fp-reveal${index < 2 ? " fp-promise-wide" : ""}`}
                data-reveal
                style={delay(170 + index * 80)}
              >
                <div className="fp-promise-icon" aria-hidden="true">
                  <PromiseIcon icon={card.icon} />
                </div>
                <h3 className="fp-promise-heading">{fill(card.title)}</h3>
                <p className="fp-promise-copy">{fill(card.text)}</p>
                <span className="fp-promise-num" aria-hidden="true">
                  0{index + 1}
                </span>
              </article>
            ))}
          </div>

          <div className="fp-ready fp-reveal" data-reveal style={delay(100)}>
            {!readyAnswered ? (
              <>
                <div className="fp-ready-ornament" aria-hidden="true">
                  <span />
                  <i>♥</i>
                  <span />
                </div>
                <h3 className="fp-ready-question">{fill(config.future.question)}</h3>
                <button
                  type="button"
                  className="fp-btn fp-btn-gold fp-btn-big"
                  onClick={handleReadyYes}
                >
                  <span>{fill(config.future.yes)}</span>
                </button>
              </>
            ) : (
              <div className="fp-answer">
                <p className="fp-answer-title" role="status">
                  {fill(config.future.answer)}
                </p>
                <ReplyBox
                  id="fp-ready-note"
                  label={fill(config.reply.label)}
                  placeholder={fill(config.reply.placeholder)}
                  buttonLabel={fill(config.reply.button)}
                  hint={fill(config.reply.hint)}
                  note={note}
                  onNoteChange={setNote}
                  href={whatsappLink([
                    ...(proposalAnswered ? [fill(config.reply.proposalYes)] : []),
                    fill(config.reply.readyYes),
                  ])}
                />
                <button
                  type="button"
                  className="fp-btn fp-btn-ghost"
                  onClick={() => goTo("closing")}
                >
                  <span>{fill(config.future.answerCta)}</span>
                  <ArrowDown />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        className="fp-section fp-closing"
        id="closing"
        data-section="closing"
        aria-labelledby="fp-closing-title"
      >
        <StarField count={26} seed={71} />
        <div className="fp-closing-sun" aria-hidden="true" />
        <div className="fp-closing-horizon" aria-hidden="true" />

        <div className="fp-section-inner fp-closing-inner">
          <header className="fp-section-head fp-section-head-center fp-closing-head">
            <p className="fp-eyebrow fp-reveal" data-reveal>
              {fill(config.closing.kicker)}
            </p>
            <h2
              id="fp-closing-title"
              className="fp-closing-title fp-reveal"
              data-reveal
              style={delay(80)}
            >
              <span>{fill(config.closing.title)}</span>
              <span className="fp-closing-title-accent">
                {fill(config.closing.titleLine2)}
              </span>
            </h2>
            <p className="fp-closing-script fp-reveal" data-reveal style={delay(160)}>
              {fill(config.closing.script)}
            </p>
          </header>

          <div className="fp-polaroids">
            {config.closing.photos.map((photo, index) => (
              <figure
                key={photo.src}
                className={`fp-polaroid fp-polaroid-${index + 1} fp-reveal`}
                data-reveal
                style={delay(180 + index * 110)}
              >
                <div className="fp-polaroid-media">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 760px) 76vw, 300px"
                    className="fp-polaroid-img"
                  />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>

          <div className="fp-closing-message fp-reveal" data-reveal style={delay(80)}>
            <p className="fp-closing-wish">{fill(config.closing.wish)}</p>
            <p className="fp-closing-ps">{fill(config.closing.ps)}</p>
            <p className="fp-closing-from">{fill(config.closing.from)}</p>
          </div>

          <div className="fp-closing-actions fp-reveal" data-reveal style={delay(160)}>
            <button type="button" className="fp-btn fp-btn-ghost fp-replay" onClick={handleReplay}>
              <span>{fill(config.closing.replay)}</span>
            </button>
          </div>

          <footer className="fp-footer">
            <span className="fp-footer-spark" aria-hidden="true">
              ✦
            </span>
            <p>{fill(config.closing.footer)}</p>
            <span className="fp-footer-spark" aria-hidden="true">
              ✦
            </span>
          </footer>
        </div>
      </section>
    </main>
  );
}
