import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { getUsage } from "@/lib/usage";
import { Trend } from "@/components/Charts";

export default async function Overview() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const uid = user!.id;
  const [{ data: brand }, { data: runs }, u] = await Promise.all([
    sb.from("brands").select("*").eq("user_id", uid).maybeSingle(),
    sb.from("runs").select("created_at,mentioned,position,sentiment,competitors_mentioned").eq("user_id", uid).order("created_at"),
    getUsage(sb, uid),
  ]);
  const all = runs ?? [];
  const mentioned = all.filter(r => r.mentioned);
  const score = all.length ? Math.round((mentioned.length / all.length) * 100) : null;
  const pos = mentioned.filter(r => r.position).map(r => r.position as number);
  const avgPos = pos.length ? (pos.reduce((a, b) => a + b, 0) / pos.length).toFixed(1) : "n/a";
  const byDay = new Map<string, [number, number]>();
  all.forEach(r => { const d = r.created_at.slice(0, 10); const [m, t] = byDay.get(d) ?? [0, 0]; byDay.set(d, [m + (r.mentioned ? 1 : 0), t + 1]); });
  const series = [...byDay].map(([day, [m, t]]) => ({ day: day.slice(5), score: Math.round((m / t) * 100) }));
  const rivals = new Map<string, number>(); all.forEach(r => (r.competitors_mentioned as string[]).forEach(c => rivals.set(c, (rivals.get(c) ?? 0) + 1)));
  const tile = (t: string, v: string) => <div className="card p-5"><div className="text-sm text-neutral-500">{t}</div><div className="mt-2 text-3xl font-semibold">{v}</div></div>;
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Overview</h1>
      {!brand && <div className="card p-5 text-sm">Start by adding your brand in <Link className="underline" href="/dashboard/settings">Settings</Link>, then track a few prompts.</div>}
      <div className="grid gap-4 md:grid-cols-4">
        {tile("Visibility score", score === null ? "n/a" : score + "%")}{tile("Avg. position", avgPos)}{tile("Runs this month", `${u.runs} / ${u.maxRuns}`)}{tile("Tracked prompts", `${u.prompts} / ${u.maxPrompts}`)}
      </div>
      <div className="card p-5"><div className="mb-3 text-sm text-neutral-400">Visibility over time</div>{series.length ? <Trend data={series} /> : <p className="text-sm text-neutral-500">No runs yet. Add a prompt and run it to see your trend.</p>}</div>
      <div className="card p-5"><div className="mb-3 text-sm text-neutral-400">Competitors named in answers</div>
        {rivals.size ? [...rivals].sort((a, b) => b[1] - a[1]).map(([n, c]) => <div key={n} className="flex justify-between border-b border-line py-2 text-sm"><span>{n}</span><span className="text-neutral-500">{c} answers</span></div>) : <p className="text-sm text-neutral-500">None yet.</p>}</div>
      <a href="/api/export" className="btn-white">Export runs (CSV)</a>
    </div>
  );
}
