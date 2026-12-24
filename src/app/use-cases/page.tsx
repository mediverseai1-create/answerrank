import { Page, CTA } from "@/components/Chrome";
import { PageHero, Cards } from "@/components/Hero";
export default function P() { return (<Page><PageHero title="How operators put AnswerRank to work" sub="Representative use cases for commercial teams." cta={false} />
<Cards cols={2} items={[
  { t: "Software vendors", d: "Track vendor comparison prompts and draft the pages that keep the company on the shortlist." },
  { t: "Retail businesses", d: "Monitor category buying prompts and direct content spend to the gaps." },
  { t: "Agencies", d: "Measure client visibility and report it with exportable, auditable data." },
  { t: "Travel operators", d: "See which competitors AI engines recommend first and respond with targeted content." }]} /><CTA /></Page>); }
