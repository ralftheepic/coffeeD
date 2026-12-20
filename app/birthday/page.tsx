import type { Metadata } from "next";
import BirthdayClient from "./BirthdayClient";
import "./birthday.css";

export const metadata: Metadata = {
  title: "A Little Birthday Surprise Just For You 🎂",
  description: "A tiny birthday celebration made with a lot of pyaar, waiting for exactly one person.",
  openGraph: {
    title: "A Little Birthday Surprise Just For You 🎂",
    description: "A tiny birthday celebration made with a lot of pyaar, waiting for exactly one person.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "A Little Birthday Surprise Just For You 🎂",
    description: "A tiny birthday celebration made with a lot of pyaar, waiting for exactly one person.",
  },
};

export default function BirthdayPage() {
  return <BirthdayClient />;
}
