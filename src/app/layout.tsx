import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AnswerRank: AI answer visibility for B2B teams",
  description: "AI that analyzes how AI engines recommend your business, finds the gaps and drafts the content to close them.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
