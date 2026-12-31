import type { ForPriyankaPromiseIcon } from "@/lib/forPriyanka";

function makeStars(count: number, initialSeed: number) {
  let seed = initialSeed;
  const next = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  return Array.from({ length: count }, (_, index) => ({
    key: index,
    x: Number((next() * 100).toFixed(2)),
    y: Number((next() * 100).toFixed(2)),
    size: Number((1.2 + next() * 2.3).toFixed(2)),
    opacity: Number((0.25 + next() * 0.65).toFixed(2)),
    delay: Number((next() * 5).toFixed(2)),
    duration: Number((3 + next() * 4).toFixed(2)),
  }));
}

export function StarField({
  count = 38,
  seed = 2027,
  className = "",
}: {
  count?: number;
  seed?: number;
  className?: string;
}) {
  const stars = makeStars(count, seed);

  return (
    <div className={`fp-stars ${className}`.trim()} aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.key}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export function RingArt({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`fp-ring-art ${className}`.trim()}
      viewBox="0 0 220 160"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="fp-ring-gold"
          x1="48"
          y1="34"
          x2="176"
          y2="146"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fff1cc" />
          <stop offset="0.48" stopColor="#ffc56f" />
          <stop offset="1" stopColor="#f39467" />
        </linearGradient>
        <radialGradient
          id="fp-ring-glow"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(110 112) rotate(90) scale(58 92)"
        >
          <stop stopColor="#ffd68a" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ffd68a" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="fp-ring-diamond"
          x1="86"
          y1="28"
          x2="132"
          y2="86"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fffaf0" stopOpacity="0.48" />
          <stop offset="1" stopColor="#ffc9a3" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="112" rx="94" ry="46" fill="url(#fp-ring-glow)" />

      <path
        d="M62 98c-5 26 19 45 48 45s53-19 48-45"
        stroke="url(#fp-ring-gold)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M67 101c-3 21 18 36 43 36s46-15 43-36"
        stroke="#fff3d6"
        strokeOpacity="0.5"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      <path d="M101 88h18l6 10-15 10-15-10 6-10Z" fill="url(#fp-ring-gold)" />
      <path d="M101 88l9 10-9 10M119 88l-9 10 9 10" stroke="#8b4a36" strokeOpacity="0.42" strokeWidth="1" />

      <path
        d="M110 22 136 50 110 88 84 50 110 22Z"
        fill="url(#fp-ring-diamond)"
        stroke="url(#fp-ring-gold)"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M84 50h52M110 22 97 50l13 38M110 22l13 28-13 38"
        stroke="#ffe7bd"
        strokeOpacity="0.72"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      <path d="M96 86l-2 7M124 86l2 7" stroke="url(#fp-ring-gold)" strokeWidth="2.4" strokeLinecap="round" />

      <path d="M39 48l2.4 6.6L48 57l-6.6 2.4L39 66l-2.4-6.6L30 57l6.6-2.4L39 48Z" fill="#ffe3a8" />
      <path d="M176 27l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8 1.8-5Z" fill="#ffd1b0" />
      <path d="M184 106l1.4 4 4 1.4-4 1.4-1.4 4-1.4-4-4-1.4 4-1.4 1.4-4Z" fill="#ffe9c4" opacity="0.8" />
      <circle cx="58" cy="28" r="1.8" fill="#ffe9c4" opacity="0.7" />
      <circle cx="154" cy="74" r="1.5" fill="#ffd1b0" opacity="0.65" />
    </svg>
  );
}

export function BeachArt({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`fp-beach-art ${className}`.trim()}
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fp-beach-sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#1d0e3d" />
          <stop offset="0.52" stopColor="#6d3261" />
          <stop offset="1" stopColor="#ec9175" />
        </linearGradient>
        <linearGradient id="fp-beach-sea" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#87406d" />
          <stop offset="0.42" stopColor="#3c1b50" />
          <stop offset="1" stopColor="#100722" />
        </linearGradient>
        <radialGradient id="fp-beach-sun" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#fff6df" />
          <stop offset="0.58" stopColor="#ffd594" />
          <stop offset="1" stopColor="#ff9e76" />
        </radialGradient>
        <radialGradient id="fp-beach-glow" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#ffc482" stopOpacity="0.7" />
          <stop offset="0.55" stopColor="#ff9d7c" stopOpacity="0.24" />
          <stop offset="1" stopColor="#ff9d7c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fp-beach-reflection" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffd9a2" stopOpacity="0.72" />
          <stop offset="1" stopColor="#ffb184" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="480" height="300" fill="url(#fp-beach-sky)" />

      <g fill="#fff4e4">
        <circle cx="54" cy="34" r="1.3" opacity="0.8" />
        <circle cx="92" cy="62" r="1" opacity="0.55" />
        <circle cx="136" cy="28" r="1.5" opacity="0.7" />
        <circle cx="192" cy="48" r="1" opacity="0.5" />
        <circle cx="244" cy="24" r="1.4" opacity="0.65" />
        <circle cx="292" cy="54" r="1" opacity="0.48" />
        <circle cx="386" cy="34" r="1.6" opacity="0.75" />
        <circle cx="430" cy="70" r="1.1" opacity="0.6" />
        <circle cx="454" cy="26" r="1.3" opacity="0.65" />
        <circle cx="28" cy="86" r="1.1" opacity="0.5" />
        <circle cx="164" cy="82" r="1.1" opacity="0.45" />
        <circle cx="410" cy="94" r="1" opacity="0.45" />
      </g>

      <circle cx="330" cy="140" r="122" fill="url(#fp-beach-glow)" />
      <circle cx="330" cy="138" r="48" fill="url(#fp-beach-sun)" />

      <g fill="#3b1c4f" opacity="0.55">
        <path d="M50 144c4-12 12-18 22-20-7 4-11 10-13 20H50Z" />
        <path d="M108 144c4-15 13-22 25-24-8 5-13 12-15 24h-10Z" />
      </g>
      <g fill="none" stroke="#3b1c4f" strokeWidth="2" strokeLinecap="round" opacity="0.6">
        <path d="M232 82q8-7 16 0q8-7 16 0" />
        <path d="M372 68q6-5 12 0q6-5 12 0" />
      </g>

      <rect y="146" width="480" height="154" fill="url(#fp-beach-sea)" />
      <rect y="144.5" width="480" height="2" fill="#ffd9a8" opacity="0.58" />

      <rect x="282" y="147" width="96" height="74" fill="url(#fp-beach-reflection)" opacity="0.55" />
      <g fill="#ffd390">
        <rect x="304" y="158" width="52" height="4" rx="2" opacity="0.7" />
        <rect x="292" y="172" width="76" height="4" rx="2" opacity="0.58" />
        <rect x="278" y="188" width="100" height="4" rx="2" opacity="0.45" />
        <rect x="260" y="206" width="134" height="5" rx="2.5" opacity="0.3" />
      </g>

      <path
        d="M0 172c58-12 110 12 172 0s116 12 178 0c42-8 86 4 130 0v132H0V172Z"
        fill="#2b1648"
        opacity="0.5"
      />
      <path
        d="M0 202c56-14 108 14 174 2s114 12 176 0c44-8 86 8 130 0v100H0V202Z"
        fill="#1b0d33"
        opacity="0.68"
      />
      <path
        d="M0 236c54-16 112 14 178 2s116 14 176 0c44-10 84 6 126 0v66H0V236Z"
        fill="#0c051d"
      />
      <path
        d="M0 238c54-16 112 14 178 2s116 14 176 0c44-10 84 6 126 0"
        fill="none"
        stroke="#ffd7b0"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <path
        d="M36 264c44-9 80 8 122 2s78 6 118 0 80 8 126 2"
        fill="none"
        stroke="#ffd7b0"
        strokeOpacity="0.2"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CafeCups({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`fp-cafe-cups ${className}`.trim()}
      viewBox="0 0 420 300"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fp-cafe-gold" x1="74" y1="96" x2="340" y2="262" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff0cf" />
          <stop offset="0.5" stopColor="#ffc98f" />
          <stop offset="1" stopColor="#ff9c82" />
        </linearGradient>
        <linearGradient id="fp-cafe-heart" x1="190" y1="124" x2="230" y2="164" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffc3ad" />
          <stop offset="1" stopColor="#ff7f92" />
        </linearGradient>
        <radialGradient id="fp-cafe-halo" cx="0.5" cy="0.56" r="0.5">
          <stop stopColor="#ffcd91" stopOpacity="0.34" />
          <stop offset="0.62" stopColor="#ff9b7e" stopOpacity="0.1" />
          <stop offset="1" stopColor="#ff9b7e" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="210" cy="176" rx="188" ry="144" fill="url(#fp-cafe-halo)" />

      <g fill="#ffe2ba" opacity="0.72">
        <path d="M60 78l2.2 6 6 2.2-6 2.2-2.2 6-2.2-6-6-2.2 6-2.2 2.2-6Z" />
        <path d="M352 110l1.8 4.8 4.8 1.8-4.8 1.8-1.8 4.8-1.8-4.8-4.8-1.8 4.8-1.8 1.8-4.8Z" />
        <circle cx="88" cy="144" r="2" opacity="0.65" />
        <circle cx="330" cy="64" r="1.8" opacity="0.7" />
        <circle cx="126" cy="68" r="1.4" opacity="0.55" />
      </g>

      <g className="fp-steam-group" stroke="#ffe7c4" strokeWidth="3" strokeLinecap="round" opacity="0.74">
        <path className="fp-steam fp-steam-a" d="M122 158c-11-18 12-27 2-46" />
        <path className="fp-steam fp-steam-b" d="M150 154c-12-20 13-31 1-54" />
        <path className="fp-steam fp-steam-c" d="M304 164c-11-16 11-26 2-43" />
        <path className="fp-steam fp-steam-d" d="M279 160c-10-16 10-26 1-44" />
      </g>

      <path
        d="M210 160c-16-14-20-25-12-33 6-7 12-1 12 4 0-5 6-11 12-4 8 8 4 19-12 33Z"
        fill="url(#fp-cafe-heart)"
      />

      <g stroke="url(#fp-cafe-gold)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M44 252h332" />
        <path d="M74 260h272" strokeOpacity="0.35" strokeWidth="2" />

        <ellipse cx="146" cy="242" rx="72" ry="12" fill="#ffd9a5" fillOpacity="0.07" />
        <path
          d="M105 180c2 24 10 42 26 51 10 6 20 6 30 0 16-9 24-27 26-51"
          fill="#ffe2b5"
          fillOpacity="0.07"
        />
        <ellipse cx="146" cy="180" rx="43" ry="10.5" fill="#ffd9a5" fillOpacity="0.08" />
        <path d="M186 190c27-6 33 24-1 32" />
        <ellipse cx="146" cy="181" rx="35" ry="6.8" fill="#cc6f5c" fillOpacity="0.38" stroke="none" />

        <ellipse cx="272" cy="245" rx="68" ry="11.5" fill="#ffd9a5" fillOpacity="0.07" />
        <path
          d="M234 188c2 22 9 38 23 46 9 6 19 6 28 0 14-8 21-24 23-46"
          fill="#ffe2b5"
          fillOpacity="0.07"
        />
        <ellipse cx="271" cy="188" rx="39" ry="9.5" fill="#ffd9a5" fillOpacity="0.08" />
        <path d="M233 198c-25-5-30 22 1 29" />
        <ellipse cx="271" cy="189" rx="31" ry="6" fill="#cc6f5c" fillOpacity="0.38" stroke="none" />
      </g>

      <path
        d="M194 152c-3-4-7-2-7 2 0 5 7 9 7 9s7-4 7-9c0-4-4-6-7-2Z"
        fill="#ffb6a4"
        opacity="0.85"
      />
      <path
        d="M112 106l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6 1.6-4.4Z"
        fill="#ffe9c8"
        opacity="0.7"
      />
    </svg>
  );
}

export function PromiseIcon({ icon }: { icon: ForPriyankaPromiseIcon }) {
  const shared = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (icon === "snow") {
    return (
      <svg {...shared}>
        <path d="M5 39h38" />
        <path d="M8 39l9-16 6.5 10 5-7.5L39 39" />
        <path d="M14.6 26.8l2.4 2.7 2.4-2" />
        <path d="M36 7v13M30.4 10.2l11.2 6.6M41.6 10.2L30.4 16.8" />
        <path d="M34.2 8.4L36 6.5l1.8 1.9M34.2 18.6L36 20.5l1.8-1.9" />
        <path d="M11 12a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
      </svg>
    );
  }

  if (icon === "food") {
    return (
      <svg {...shared}>
        <path d="M24 7 40 36c-6 4-26 4-32 0L24 7Z" />
        <path d="M9 35.5c7 3.6 23 3.6 30 0" />
        <circle cx="23" cy="22" r="2.4" />
        <circle cx="29.5" cy="30" r="2.2" />
        <circle cx="17.5" cy="30.5" r="2.1" />
      </svg>
    );
  }

  if (icon === "walk") {
    return (
      <svg {...shared}>
        <g transform="rotate(-14 31 15)">
          <ellipse cx="31" cy="15" rx="5" ry="8" />
          <circle cx="26" cy="6" r="1.7" />
          <circle cx="30" cy="4.5" r="1.7" />
          <circle cx="34" cy="5.5" r="1.7" />
        </g>
        <g transform="rotate(10 17 33)">
          <ellipse cx="17" cy="33" rx="5" ry="8" />
          <circle cx="12" cy="24" r="1.7" />
          <circle cx="16" cy="22.5" r="1.7" />
          <circle cx="20" cy="23.5" r="1.7" />
        </g>
      </svg>
    );
  }

  if (icon === "chai") {
    return (
      <svg {...shared}>
        <path d="M12 20h22v10a10 10 0 0 1-10 10h-2a10 10 0 0 1-10-10V20Z" />
        <path d="M34 23h3a5 5 0 0 1 0 10h-3" />
        <path d="M8 42h30" />
        <path d="M18 15c-2-2 2-4 0-7M27 15c-2-2 2-4 0-7" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <path d="M9 23c0-4 7-7 15-7s15 3 15 7" />
      <path d="M24 16v-4" />
      <path d="M11 23v10a8 8 0 0 0 8 8h10a8 8 0 0 0 8-8V23" />
      <path d="M11 27H7v5h4M37 27h4v5h-4" />
      <path d="M19 8c-1.5-1.5 1.5-3 0-4.5M29 8c-1.5-1.5 1.5-3 0-4.5" />
    </svg>
  );
}
