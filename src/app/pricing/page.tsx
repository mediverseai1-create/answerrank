import Link from "next/link";
import { Page, CTA } from "@/components/Chrome";
import { plans } from "@/lib/site";

const faqs = [
  ["What does a run cost?", "Each time a tracked prompt is sent to the answer engine counts as one run."],
  ["Which engines are supported?", "Gemini is live today. Additional engines will be added to the same workflow."],
  ["What happens at my limit?", "Runs pause until the next month or until you upgrade. Existing data stays available."],
  ["When does paid access start?", "After Stripe confirms your payment to our webhook, usually within seconds."],
];

export default function Pricing() {
  return (
    <Page>
      <section className="hero-glow pt-24 pb-10 text-center"><h1 className="text-5xl font-semibold tracking-tight">Meet your AI Marketer</h1><p className="mt-4 text-neutral-400">Pick a plan, or start free and upgrade when you need more runs.</p></section>
      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-20 md:grid-cols-4">
        {plans.map(p => (
          <div key={p.id} className={`card p-6 flex flex-col ${p.popular ? "border-accent-ink/50" : ""}`}>
            <h3 className="text-lg">{p.name}{p.popular && <span className="ml-2 text-xs text-accent-ink">Popular</span>}</h3>
            <div className="mt-3 text-4xl font-semibold">{p.price}<span className="text-sm text-neutral-500"> /mo</span></div>
            <ul className="mt-5 flex-1 space-y-2 text-sm text-neutral-400">{p.perks.map(k => <li key={k}>✓ {k}</li>)}</ul>
            <Link href={p.id === "free" ? "/signup" : "/signup?plan=" + p.id} className="btn-white mt-6 text-center">{p.id === "free" ? "Sign up free" : "Sign up & choose " + p.name}</Link>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-3xl px-4 pb-20"><h2 className="mb-6 text-2xl font-semibold">Frequently asked questions</h2>
        {faqs.map(([q, a]) => <details key={q} className="border-b border-line py-4"><summary className="cursor-pointer">{q}</summary><p className="mt-2 text-sm text-neutral-400">{a}</p></details>)}</section>
      <CTA />
    </Page>
  );
}
