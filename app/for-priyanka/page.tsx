import type { Metadata, Viewport } from "next";
import { forPriyankaConfig } from "@/lib/forPriyanka";
import ForPriyankaClient from "./ForPriyankaClient";
import "./for-priyanka.css";

const title = `Happy New Year, ${forPriyankaConfig.name} ✨`;
const description =
  "A little New Year wish, written straight from the heart — for Priyanka.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#08031c",
};

export default function ForPriyankaPage() {
  return <ForPriyankaClient />;
}
