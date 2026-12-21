import { Page, CTA } from "@/components/Chrome";
export default function About() {
  return (<Page><section className="hero-glow pt-24 pb-10 text-center px-4"><h1 className="text-5xl font-semibold tracking-tight">About AnswerRank</h1></section>
    <section className="mx-auto max-w-2xl space-y-5 px-4 pb-20 text-neutral-300"><p>AnswerRank exists because the way people discover brands is changing. Assistants now answer questions directly, and the brands they name win attention.</p><p>We build tools that make that visible: what AI says, how often you appear and what to do about it. Every number in the product comes from runs you can inspect.</p></section><CTA /></Page>);
}
