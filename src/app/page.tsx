import Link from "next/link";
import { Page, CTA } from "@/components/Chrome";
import { features } from "@/lib/site";
import { posts } from "@/lib/posts";

const brands = ["Northwind", "Lumio", "Brightpath", "Quillon", "Aster&Co", "Fieldnote"];
const roles = ["Search", "Content", "Social", "Growth", "PR & Comms", "Product", "Brand"];
const stats = [
  ["3 min", "from sign-up to first visibility score"],
  ["6", "context areas grounding every draft"],
  ["24/7", "scheduled prompt runs on your tracked questions"],
  ["100%", "of drafts held for your approval"],
];
const loops = [
  ["Prove the impact", "Connect traffic signals to see which AI crawlers read your pages and which answers refer visitors."],
  ["Benchmark against peers", "Compare your visibility score with the competitors you choose to track."],
  ["Check the claims", "Flag answers where AI states something inaccurate about your brand."],
  ["Measure the tone", "Score every recorded answer so you can watch sentiment move."],
];
const ctx = [["Company", "Positioning and narrative"], ["Audience", "Personas and priorities"], ["Competitors", "Rivals and differentiators"], ["Offerings", "Products and capabilities"], ["Strategy", "Goals and direction"], ["Execution", "Programs in flight"]];

export default function Home() {
  return (
    <Page>
      <section className="hero-glow pt-28 pb-16 text-center">
        <h1 className="mx-auto max-w-3xl px-4 text-5xl md:text-6xl font-semibold tracking-tight leading-[1.05]">The answer-visibility platform to win <span className="text-neutral-300">Gemini</span></h1>
        <p className="mx-auto mt-6 max-w-xl px-4 text-lg text-neutral-400">AI engines now decide what shoppers read first. AnswerRank shows where you stand and drafts the work to move up.</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/signup" className="btn-white">Sign up free</Link><Link href="/login" className="btn-ghost border border-line rounded-lg">Sign in</Link></div>
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-[180px_1fr] card overflow-hidden text-left">
          <aside className="hidden md:block border-r border-line p-4 text-sm text-neutral-400 space-y-2"><div className="text-white">Northwind</div><div>AI Marketer</div><div>Prompts</div><div>Context</div><div>Reports</div></aside>
          <div className="col-span-2 md:col-span-1 p-6">
            <div className="text-xs text-neutral-500">Visibility overview · sample data</div>
            <div className="mt-3 rounded-xl bg-white/5 p-4 text-sm">Find a question where Northwind is missing from AI answers and draft a page for it.</div>
            <div className="mt-3 rounded-xl border border-line p-4 text-sm text-neutral-300">Found 4 gaps. Drafted 2 pages and staged them for review — nothing is live.</div>
          </div>
        </div>
      </section>

      <section className="border-y border-line py-10"><p className="text-center text-sm text-neutral-500">Powering marketing teams</p>
        <div className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-12 gap-y-4 px-4 text-neutral-500 font-semibold">{brands.map(b => <span key={b}>{b}</span>)}</div></section>

      <section className="dotgrid py-40 text-center"><h2 className="mx-auto max-w-3xl px-4 text-4xl md:text-5xl font-semibold tracking-tight">AI search created more work than any team can do by hand</h2></section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-4xl font-semibold tracking-tight">Your AI Marketer closes the gap</h2>
        <p className="mt-3 text-neutral-400">It spots the work worth doing, drafts it and asks you to approve.</p>
        <div className="mt-8 flex flex-wrap gap-2">{roles.map((r, i) => <span key={r} className={`rounded-full border px-4 py-1.5 text-sm ${i === 0 ? "bg-white text-black border-white" : "border-line text-neutral-400"}`}>{r}</span>)}</div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="card p-6"><h3 className="text-xl font-medium">Win more answers</h3><p className="mt-2 text-neutral-400">Finds the questions where rivals are named instead of you, then drafts pages that answer them clearly.</p></div>
          <div className="card p-6 text-sm text-neutral-300"><div className="text-neutral-500">You</div>Find pages we are losing in AI answers and draft fixes. Do not publish.<div className="mt-4 text-neutral-500">AI Marketer</div>Drafted 3 pages against real questions. All staged for review.</div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-4xl font-semibold tracking-tight">Grounded in the context you maintain</h2>
        <p className="mt-3 text-neutral-400">Every signal, plus a living summary of your brand.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{ctx.map(([t, d]) => <div key={t} className="card p-5"><div className="text-white">{t}</div><div className="mt-1 text-sm text-neutral-500">{d}</div></div>)}</div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">{features.slice(0, 3).map(f => <Link key={f.slug} href={`/features/${f.slug}`} className="card p-6 hover:border-neutral-600"><h3 className="text-lg">{f.name}</h3><p className="mt-2 text-sm text-neutral-400">{f.blurb}</p><span className="mt-4 inline-block text-sm text-accent-ink">Learn more →</span></Link>)}</div>
      </section>

      <section className="border-y border-line py-20"><div className="mx-auto max-w-6xl px-4">
        <h2 className="text-4xl font-semibold tracking-tight">Built for marketers with high standards</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-4">{stats.map(([n, d]) => <div key={n} className="card p-6"><div className="text-4xl font-semibold">{n}</div><p className="mt-2 text-sm text-neutral-400">{d}</p></div>)}</div></div></section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-4xl font-semibold tracking-tight">Every result feeds the next draft</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">{loops.map(([t, d]) => <div key={t} className="card p-6"><h3 className="text-lg">{t}</h3><p className="mt-2 text-sm text-neutral-400">{d}</p></div>)}</div>
      </section>

      <section className="border-t border-line py-20"><div className="mx-auto max-w-6xl px-4">
        <h2 className="text-4xl font-semibold tracking-tight">See every team's results in one view</h2>
        <p className="mt-3 text-neutral-400">A sample of the overview you get after your first runs (sample data).</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[["Runs recorded", "1,240"], ["Visibility score", "42%"], ["Avg. position", "2.3"]].map(([t, v]) => <div key={t} className="card p-5"><div className="text-sm text-neutral-500">{t}</div><div className="mt-2 text-3xl font-semibold">{v}</div></div>)}
        </div>
        <div className="card mt-4 p-5"><div className="mb-3 text-sm text-neutral-400">Visibility over time</div>
          <svg viewBox="0 0 400 90" className="w-full"><polyline fill="none" stroke="#7be0b9" strokeWidth="2" points="0,70 50,62 100,66 150,48 200,52 250,34 300,38 350,22 400,18" /></svg></div>
      </div></section>

      <section className="border-t border-line py-20"><div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between"><h2 className="text-4xl font-semibold tracking-tight">Connects to your stack</h2><Link href="/integrations" className="text-sm text-accent-ink">Browse integrations →</Link></div>
        <div className="mt-8 grid gap-4 md:grid-cols-4">{["Gemini", "Supabase", "Stripe", "CSV export"].map(n => <div key={n} className="card p-5 text-center">{n}</div>)}</div>
      </div></section>

      <section className="border-t border-line py-20"><div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between"><h2 className="text-4xl font-semibold tracking-tight">Notes from the field</h2><Link href="/research" className="text-sm text-accent-ink">See all →</Link></div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{posts.map(p => <Link key={p.slug} href={`/resources/${p.slug}`} className="card p-6 hover:border-neutral-600"><h3 className="text-lg">{p.title}</h3><p className="mt-2 text-sm text-neutral-500">{p.body[0]}</p></Link>)}</div>
      </div></section>

      <section className="mx-auto max-w-6xl px-4 pb-20"><div className="grid gap-4 md:grid-cols-3">
        {[["Secure by design", "Row-level isolation keeps every workspace's data separate."], ["Connected to your stack", "Export results as CSV and bring them into your own reports."], ["Research you can use", "Notes on how AI engines choose what to cite."]].map(([t, d]) => <div key={t} className="card p-6"><h3 className="text-lg">{t}</h3><p className="mt-2 text-sm text-neutral-400">{d}</p></div>)}</div></section>
      <CTA />
    </Page>
  );
}
