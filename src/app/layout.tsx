import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AnswerRank — Win the answer in AI search",
  description: "Track how AI engines talk about your brand and let an AI Marketer draft the work to improve it.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
