import { Page, CTA } from "@/components/Chrome";
import { PageHero } from "@/components/Hero";
export default function About() {
  return (<Page><PageHero title="About AnswerRank" cta={false} />
    <section className="mx-auto max-w-2xl space-y-5 px-4 pb-20 text-neutral-300"><p>B2B buying has a new gatekeeper. AI engines answer vendor questions directly, and the companies they name win the first conversation.</p><p>AnswerRank is building the system of record for that position: what AI engines say about your business, how often you appear and what your team should do next. Every figure traces back to a run you can inspect.</p></section><CTA /></Page>);
}
