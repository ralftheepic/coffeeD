import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#fff5f7",
};

export const metadata: Metadata = {
  title: "A Little Invitation Just For You 💌",
  description: "Someone made something special, and it's waiting for exactly one person.",
  openGraph: {
    title: "A Little Invitation Just For You 💌",
    description: "Someone made something special, and it's waiting for exactly one person.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "A Little Invitation Just For You 💌",
    description: "Someone made something special, and it's waiting for exactly one person.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
