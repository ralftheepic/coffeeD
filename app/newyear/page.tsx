import type { Metadata } from "next";
import { newYearConfig } from "@/lib/newyear";
import NewYearClient from "./NewYearClient";
import "./newyear.css";

const title = `Happy New Year, ${newYearConfig.name} ✨`;
const description =
  "A colorful little pixel wish made with a lot of pyaar, waiting just for you.";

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

export default function NewYearPage() {
  return <NewYearClient />;
}
