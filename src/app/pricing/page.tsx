import Link from "next/link";
import { Page, CTA } from "@/components/Chrome";
import { plans } from "@/lib/site";

const faqs = [
  ["What counts as a run?", "Each time a tracked prompt is sent to the AI engine counts as one run."],
  ["Which AI engine is supported?", "AnswerRank runs prompts on Google Gemini."],
  ["What happens at the run limit?", "Runs pause until the next month or until you upgrade. Your data stays available."],
  ["When does paid access start?", "As soon as Stripe confirms your payment. Use your account email at checkout."],
];

export default function Pricing() {
  return (
    <Page>
      <section className="hero-glow px-4 pt-20 pb-10 text-center"><h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Priced for teams that compete to win</h1><p className="mt-4 text-neutral-400">Start free. Scale tracked prompts and AI drafting as your program grows.</p></section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map(p => (
          <div key={p.id} className={`card p-6 flex flex-col ${p.popular ? "border-accent-ink/50" : ""}`}>
            <h2 className="text-lg">{p.name}{p.popular && <span className="ml-2 text-xs text-accent-ink">Popular</span>}</h2>
            <div className="mt-3 text-4xl font-semibold">{p.price}<span className="text-sm text-neutral-500"> /month</span></div>
            <ul className="mt-5 flex-1 list-disc space-y-2 pl-4 text-sm text-neutral-400">{p.perks.map(k => <li key={k}>{k}</li>)}</ul>
            <Link href={p.id === "free" ? "/signup" : "/signup?plan=" + p.id} className="btn-white mt-6 text-center">Sign up</Link>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-3xl px-4 pb-20"><h2 className="mb-6 text-2xl font-semibold">Frequently asked questions</h2>
        {faqs.map(([q, a]) => <details key={q} className="border-b border-line py-4"><summary className="cursor-pointer">{q}</summary><p className="mt-2 text-sm text-neutral-400">{a}</p></details>)}</section>
      <CTA />
    </Page>
  );
}
