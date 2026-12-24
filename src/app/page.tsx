import Link from "next/link";
import { Page, CTA } from "@/components/Chrome";
import { features, integrations } from "@/lib/site";
import { posts } from "@/lib/posts";

const loop = [
  ["Analyze", "AI answers your buyers' prompts and AnswerRank records who gets recommended, in what order and in what tone."],
  ["Prioritize", "Prompts where competitors appear and you do not are isolated as the gaps that put pipeline at risk."],
  ["Draft", "The AI Marketer writes the response, grounded in your brand context."],
  ["Verify", "Run the same prompts again and measure the movement in your visibility score."],
];
const outcomes = [
  ["Revenue", "Defend your place on the shortlist by seeing which buying prompts name competitors instead of you."],
  ["Cost", "Direct content budget to recorded gaps rather than guesswork."],
  ["Speed", "Move from detected gap to reviewable draft in one workflow."],
  ["Risk", "Catch negative or inaccurate AI narratives about your company while you can still respond."],
];
const h2 = "text-3xl md:text-4xl font-semibold tracking-tight";
const wrap = "mx-auto max-w-6xl px-4 py-20";

export default function Home() {
  return (
    <Page>
      <section className="hero-glow px-4 pt-20 md:pt-28 pb-16 text-center">
        <h1 className="mx-auto max-w-3xl text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">The AI platform that wins B2B buyers inside AI answers</h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-400">AnswerRank uses AI to analyze how your market is being recommended, pinpoint where competitors are taking your deals and draft the content that answers back.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3"><Link href="/signup" className="btn-white">Create account</Link><Link href="/login" className="btn-ghost border border-line rounded-lg">Sign in</Link></div>
        <div className="mx-auto mt-16 grid max-w-5xl md:grid-cols-[180px_1fr] card overflow-hidden text-left">
          <aside className="hidden md:block border-r border-line p-4 text-sm text-neutral-400 space-y-2"><div className="text-white">Sample Company</div><div>Overview</div><div>Prompts</div><div>AI Marketer</div><div>Context</div></aside>
          <div className="p-6">
            <div className="text-xs text-neutral-500">Illustration with sample data</div>
            <div className="mt-3 rounded-xl bg-white/5 p-4 text-sm">Draft a response for the prompts where competitors are recommended and we are not.</div>
            <div className="mt-3 rounded-xl border border-line p-4 text-sm text-neutral-300">Four gaps identified. Drafts prepared and held for your team&apos;s approval.</div>
          </div>
        </div>
      </section>

      <section className="dotgrid border-y border-line px-4 py-28 text-center"><h2 className={`mx-auto max-w-3xl ${h2}`}>AI engines now build the shortlist before your sales team gets the call.</h2></section>

      <section className={wrap}><h2 className={h2}>One AI engine, from signal to action</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">{loop.map(([t, d]) => <div key={t} className="card p-6"><h3 className="text-lg">{t}</h3><p className="mt-2 text-sm text-neutral-400">{d}</p></div>)}</div></section>

      <section className={wrap}><h2 className={h2}>Built around the outcomes leadership measures</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">{outcomes.map(([t, d]) => <div key={t} className="card p-6"><h3 className="text-lg">{t}</h3><p className="mt-2 text-neutral-400">{d}</p></div>)}</div></section>

      <section className={wrap}><h2 className={h2}>The platform</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{features.map(f => <Link key={f.slug} href={`/features/${f.slug}`} className="card p-6 hover:border-neutral-600"><h3 className="text-lg">{f.name}</h3><p className="mt-2 text-sm text-neutral-400">{f.blurb}</p></Link>)}</div></section>

      <section className="border-t border-line"><div className={wrap}><h2 className={h2}>A command view for operators</h2><p className="mt-3 text-neutral-400">Visibility, position and trend in one place. The figures below are sample data.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{[["Runs recorded", "1,240"], ["Visibility score", "42%"], ["Average position", "2.3"]].map(([t, v]) => <div key={t} className="card p-5"><div className="text-sm text-neutral-500">{t}</div><div className="mt-2 text-3xl font-semibold">{v}</div></div>)}</div>
        <div className="card mt-4 p-5"><div className="mb-3 text-sm text-neutral-400">Visibility over time</div><svg viewBox="0 0 400 90" className="w-full"><polyline fill="none" stroke="#7be0b9" strokeWidth="2" points="0,70 50,62 100,66 150,48 200,52 250,34 300,38 350,22 400,18" /></svg></div></div></section>

      <section className="border-t border-line"><div className={wrap}><h2 className={h2}>Fits your operating stack</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">{integrations.map(i => <Link key={i.name} href="/integrations" className="card p-5 text-center hover:border-neutral-600">{i.name}</Link>)}</div></div></section>

      <section className="border-t border-line"><div className={wrap}><h2 className={h2}>Research for decision-makers</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{posts.map(p => <Link key={p.slug} href={`/resources/${p.slug}`} className="card p-6 hover:border-neutral-600"><h3 className="text-lg">{p.title}</h3><p className="mt-2 text-sm text-neutral-500">{p.body[0]}</p></Link>)}</div></div></section>
      <CTA />
    </Page>
  );
}
