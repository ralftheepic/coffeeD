export type NewYearWideCrop = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type NewYearPhoto = {
  src: string;
  alt: string;
  caption: string;
  crop: {
    x: number;
    y: number;
    size: number;
  };
  wide?: NewYearWideCrop;
};

export const newYearConfig = {
  name: "Piyu",
  sender: "Vinay",
  year: 2027,
  eyebrow: "For my favourite person",
  titleTop: "Happy New Year",
  subtitle: "Naye saal ki shuruaat tumhari smile se ho, {name}. ✨",
  tapHint: "tap the pixels to make them sparkle",
  wishes: [
    "Naya saal tumhare liye dher saari khushiyan aur pyaar laye. ✨",
    "Har din tumhari smile pehle se bhi zyada chamke. 💗",
    "{year} mein bhi tum, main, aur hamari baatein. 💌",
    "Tumhari har dua qubool ho, har sapna poora ho. 🌟",
    "Naye saal ki pehli wish — tumhara saath, hamesha. 🥂",
  ],
  countdownLabel: "New Year begins in",
  arrivedTitle: "Happy New Year is here!",
  arrivedNote: "The new year is here — and you're still my favourite part of it. 🎉",
  signoff: "With all my heart,",
  footer: "Made with a little extra pyaar",
  photos: [
    {
      src: "/photos/piyu-1.jpg",
      alt: "smiling in a golden heritage courtyard",
      caption: "That smile 🥹",
      crop: { x: 0.388, y: 0.391, size: 0.22 },
      wide: { x: 0.02, y: 0.36, w: 0.72, h: 0.32 },
    },
    {
      src: "/photos/piyu-2.jpg",
      alt: "in a pink lehenga under a glowing chandelier",
      caption: "My favourite kind of magic ✨",
      crop: { x: 0.45, y: 0.425, size: 0.31 },
      wide: { x: 0.16, y: 0.39, w: 0.72, h: 0.32 },
    },
    {
      src: "/photos/piyu-3.jpg",
      alt: "in a yellow outfit surrounded by fairy lights",
      caption: "Pretty in every frame 🌸",
      crop: { x: 0.38, y: 0.0, size: 0.21 },
      wide: { x: 0.15, y: 0.0, w: 0.6, h: 0.27 },
    },
    {
      src: "/photos/piyu-4.jpg",
      alt: "in a red outfit taking a mirror selfie",
      caption: "Every picture, a happy memory 💌",
      crop: { x: 0.48, y: 0.36, size: 0.31 },
      wide: { x: 0.13, y: 0.35, w: 0.68, h: 0.31 },
    },
    {
      src: "/photos/piyu-5.jpg",
      alt: "smiling outdoors under a blue sky and green grass",
      caption: "Forever my favourite person 💗",
      crop: { x: 0.355, y: 0.45, size: 0.29 },
      wide: { x: 0.07, y: 0.39, w: 0.7, h: 0.32 },
    },
  ] satisfies NewYearPhoto[],
};
