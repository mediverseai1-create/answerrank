import { Page, CTA } from "@/components/Chrome";
const cases = [
  ["Online retailer", "Tracks 40 shopping questions weekly and uses gaps to prioritise buying guides."],
  ["B2B software team", "Monitors comparison questions and drafts pages that answer them directly."],
  ["Marketing agency", "Runs separate workspaces per client and exports monthly visibility reports."],
  ["Travel brand", "Watches destination questions and tracks which rivals AI recommends first."],
];
export default function Customers() {
  return (<Page>
    <section className="hero-glow pt-24 pb-10 text-center"><h1 className="text-5xl font-semibold tracking-tight">How teams use AnswerRank</h1><p className="mt-4 text-neutral-500 text-sm">Illustrative scenarios, not customer testimonials.</p></section>
    <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-20 md:grid-cols-2">{cases.map(([t, d]) => <div key={t} className="card p-6"><h3 className="text-lg">{t}</h3><p className="mt-2 text-sm text-neutral-400">{d}</p></div>)}</section>
    <CTA /></Page>);
}
