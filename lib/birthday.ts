export type BirthdayPhoto = {
  src: string;
  alt: string;
  caption: string;
  shayari: string[];
};

export type BirthdayCoupon = {
  emoji: string;
  title: string;
  detail: string;
};

export const birthdayConfig = {
  name: "Piyu",
  sender: "Vinay",
  gate: {
    eyebrow: "Sealed with a little pyaar",
    title: "A little birthday surprise for",
    lead: "No peeking yet! There's a whole day of wishes, memories aur chhote chhote surprises waiting inside.",
    button: "Unwrap your birthday surprise 🎀",
    hint: "P.S. This one was made especially for you. 🌷",
  },
  hero: {
    eyebrow: "Today is all about you",
    title: "Happy Birthday",
    subtitle: "Hope your day is as beautiful as you are.",
    note: "Aaj ka din duniya ke liye normal ho sakta hai, par mere liye yeh sabse special hai — kyunki aaj {name} ka birthday hai. 🎂",
    wishPrompt: "Make a wish & blow the candles 🕯️",
    wishDone: "Wish made! May every single dream of yours come true, {name}. ✨",
  },
  letter: {
    eyebrow: "A little note from me",
    title: "For you, always 💌",
    paragraphs: [
      "Dear Priyanka,",
      "Happy Birthday to the person who makes my ordinary days feel like a celebration. Tumhari smile, tumhari baatein, aur tumhara woh cute sa mole — sab kuch mere favourite hai.",
      "I hope this year brings you every little thing that makes your eyes light up. Aur agar kuch bhi ho, I'll always be right here — cheering for you, annoying you, aur endlessly pampering you. 🙈💗",
      "May all your wishes come true — and I hope I get to be a part of every single one of them. :)",
      "I know we've spent very limited time together, and you are damn busy post our PM Narendra Modi — but I'll be waiting for you, whenever you can spare a little time for me too. 💗",
    ],
    signoff: "Your loving future",
  },
  us: {
    eyebrow: "Us, so far",
    title: "Our first photo 💞",
    src: "/photos/us.png",
    width: 1246,
    height: 626,
    alt: "Us — our first photo together",
    message: [
      "Humari pehli photo — abhi tak sirf yahi ek hai mere paas. 🥹",
      "Aur tumne humari first photo abhi tak share nahi ki hahaha! 😄",
      "Come back soon, I'm waiting for you. 💗",
    ],
  },
  gallery: {
    eyebrow: "Memories in frames",
    title: "My favourite frames of you 📸",
    note: "A few moments I never get tired of looking at.",
    revealHint: "Tap the stack to reveal our memories",
    revealLabel: "Reveal our photo memories",
    photos: [
      {
        src: "/photos/piyu-1.jpg",
        alt: "Piyu smiling in a favourite moment",
        caption: "That smile 🥹",
        shayari: [
          "तेरी मुस्कान देखकर",
          "दिल मेरा मुस्कुरा उठता है,",
          "जैसे बारिश के बाद",
          "आँगन में धूप खिल उठती है।",
        ],
      },
      {
        src: "/photos/piyu-2.jpg",
        alt: "Piyu in a pretty portrait",
        caption: "My favourite kind of magic ✨",
        shayari: [
          "तेरी आँखों में कोई जादू है,",
          "जो दिल को छू जाता है,",
          "तेरे साथ हर आम पल भी",
          "एक त्योहार बन जाता है।",
        ],
      },
      {
        src: "/photos/piyu-3.jpg",
        alt: "Piyu looking lovely in a candid frame",
        caption: "Pretty in every frame 🌸",
        shayari: [
          "हर तस्वीर में तू सजती है,",
          "जैसे बाग में कोई कली,",
          "तेरी सादगी के आगे",
          "सारी दुनिया फीकी लगती है।",
        ],
      },
      {
        src: "/photos/piyu-4.jpg",
        alt: "Piyu in a happy memory",
        caption: "Every picture, a happy memory 💌",
        shayari: [
          "हर तस्वीर एक याद है,",
          "हर याद में तू बसती है,",
          "तेरे साथ की हर बात में",
          "जिंदगी मुस्कुराती है।",
        ],
      },
      {
        src: "/photos/piyu-5.jpg",
        alt: "Piyu in a cherished photo",
        caption: "Forever my favourite person 💗",
        shayari: [
          "बस यही एक दुआ है,",
          "तेरा साथ हमेशा रहे,",
          "दूर कभी न हो तू,",
          "दिल से दिल का रिश्ता रहे।",
        ],
      },
    ] satisfies BirthdayPhoto[],
  },
  coupons: {
    eyebrow: "Little birthday coupons",
    title: "Redeemable with love 🎟️",
    note: "Tap a coupon to redeem it — no expiry, ever. 💗",
    items: [
      {
        emoji: "🤗",
        title: "One warm hug",
        detail: "Redeemable anytime you miss me. No questions asked.",
      },
      {
        emoji: "☕",
        title: "A coffee date",
        detail: "Your order, my treat. Extra whipped cream included.",
      },
      {
        emoji: "🍿",
        title: "Movie night",
        detail: "You pick the movie, I'll handle all the snacks.",
      },
      {
        emoji: "🌙",
        title: "A whole day of my attention",
        detail: "No distractions, no phone — just you.",
      },
      {
        emoji: "🎁",
        title: "One surprise gift",
        detail: "Chosen with a lot of thought and a little mischief.",
      },
      {
        emoji: "💌",
        title: "One handwritten letter",
        detail: "Straight from the heart, just like this one.",
      },
    ] satisfies BirthdayCoupon[],
  },
  closing: {
    title: "Here's to more laughter, more adventures, and more us. 🥂",
    note: "Happiest birthday, {name}. 🎂 Today is all about you — may every moment of your day be filled with love, laughter aur dher saari khushiyan. 💗",
    ps: "P.S. Your date card is still waiting for you 💌",
  },
};
