export type ForPriyankaPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type ForPriyankaPromiseIcon = "snow" | "food" | "walk" | "chai" | "kitchen";

export type ForPriyankaPromiseCard = {
  icon: ForPriyankaPromiseIcon;
  title: string;
  text: string;
};

export const forPriyankaConfig = {
  name: "Priyanka",
  sender: "Vinay",
  year: 2027,
  whatsappNumber: "",
  cover: {
    kicker: "A New Year wish, made only for you",
    script: "For",
    name: "{name}",
    subtitle: "A little New Year wish, written straight from my heart.",
    cta: "Open my wish",
    hint: "Scroll gently — this one is personal.",
  },
  hero: {
    kicker: "31 · 12 · 2026  →  01 · 01 · 2027",
    greeting: "Happy New Year,",
    name: "{name}",
    line: "Nine hours with you, and the whole year already feels brighter. ✨",
    cta: "Read what's in my heart",
  },
  sunday: {
    kicker: "That Sunday",
    title: "Those nine hours",
    ticket: {
      label: "Movie date",
      meta: "One Sunday · Nine hours",
      note: "Movie: not up to the mark. Company: 10/10.",
    },
    beachTag: "The beach — where our eyes finally met",
    paragraphs: [
      "Those nine hours I spent with you last Sunday meant something really special to me. Honestly, the movie wasn't up to the mark — but I was just happy that I got to go to the movies with you. I kept stealing glances at your eyes… and there it was — that cute laal tamatar blush on your cheeks. 😄",
      "Then, on the beach, when we finally looked into each other's eyes, I noticed you got a little shy while we talked about the future — the one that's still waiting to be written. That moment gave me a clear vision of where I'm heading, and I felt absolutely confident that I'm making the right choice by choosing you. And I hope, with all my heart, that you'll choose me too.",
    ],
    proposal: {
      lead: "So, {name}…",
      question: "will you marry me?",
      note: "Take your time — I'll wait forever. 😌",
      yes: "Yes, I will 💍",
      answer: "You just made my year — and my whole life. 🥹💍",
      answerNote: "Now let me tell you about the little future I keep dreaming of with you.",
      answerCta: "Show me the little future",
    },
  },
  cafe: {
    kicker: "The beginning",
    title: "The cafe, and how I fell for you",
    paragraphs: [
      "After meeting you at the cafe, I fell for you. I know it might seem like I decided too quickly — but that's just me. I don't like beating around the bush; I like to be straight to the point. (Mujhe gol ghumna nahi aata. 😄)",
      "Honestly, I thought I'd get rejected — haha! I wasn't sure what you felt for me that day, and somehow… I got selected. I'd like to think I cleared the first round. 😌",
    ],
    stamp: "First round · cleared",
    promiseTitle: "What I'm looking for",
    promise:
      "A partner who supports me, stands with me, and helps me grow — and I'll do the same for you, even more than that. I just want you to stay with me until the very end of my life.",
  },
  future: {
    kicker: "Our little future",
    title: "The life I'm dreaming of — with you",
    subtitle:
      "Nothing fancy. Just a lot of little things I'd love to do with you, for a very long time.",
    cards: [
      {
        icon: "snow",
        title: "Snow, sunrise & sunset",
        text: "We'll go on vacations where we watch both the sunrise and the sunset, wrapped in snow. ❄️",
      },
      {
        icon: "food",
        title: "Food, your choice",
        text: "Pizza, burger, and of course momos — whatever you want, wherever you want. Just tell me, and we'll go. 🍕",
      },
      {
        icon: "walk",
        title: "Morning walks",
        text: "It's okay if you don't want to jog — just come with me for a morning walk; it'll keep us healthy and strong. 🚶",
      },
      {
        icon: "chai",
        title: "Chai & bun maska",
        text: "A cup of chai with complementary bun maska — simple, warm, and perfect with you. ☕",
      },
      {
        icon: "kitchen",
        title: "Together in the kitchen",
        text: "I'll always be there in the kitchen with you — helping, supporting, and sharing every household chore. 🍳",
      },
    ] satisfies ForPriyankaPromiseCard[],
    question: "So… are you ready for all of it? 😊",
    yes: "Yes, I'm ready 🤍",
    answer: "Then let's make this year — and a lifetime — one to remember. 🤍",
    answerCta: "Take me to our new year ✨",
  },
  reply: {
    label: "Leave a little note for me 💌",
    placeholder: "Write something for me… (optional)",
    button: "Send my answer on WhatsApp 💌",
    hint: "WhatsApp khulega — bas mera naam choose karna. 💕",
    proposalYes: "I said YES! 💍",
    readyYes: "I'm ready for all of it 🤍",
  },
  closing: {
    kicker: "Here's to us",
    title: "Here's to a new year",
    titleLine2: "that starts with you.",
    script: "and every year after.",
    wish: "Happy New Year, {name}. 🎆🤍",
    from: "— {sender}",
    photos: [
      {
        src: "/photos/piyu-1.jpg",
        alt: "Priyanka smiling in a golden heritage courtyard",
        caption: "Golden hours, golden you",
      },
      {
        src: "/photos/piyu-2.jpg",
        alt: "Priyanka in a pink lehenga under a glowing chandelier",
        caption: "My favourite kind of magic",
      },
      {
        src: "/photos/piyu-5.jpg",
        alt: "Priyanka smiling outdoors under a blue sky",
        caption: "That smile, my favourite view",
      },
    ] satisfies ForPriyankaPhoto[],
    ps: "P.S. The movie was still not up to the mark. You were the best part of those nine hours.",
    replay: "Read it again ♡",
    footer: "Made with all my heart, for {name}",
  },
};
