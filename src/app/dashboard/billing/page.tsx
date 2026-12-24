import Link from "next/link";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { getUsage } from "@/lib/usage";
import { plans } from "@/lib/site";
export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan } = await searchParams;
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const u = await getUsage(sb, user!.id);
  const chosen = plans.find(p => p.id === plan && p.link && p.id !== u.plan);
  if (chosen) redirect(`${chosen.link}?prefilled_email=${encodeURIComponent(user!.email ?? "")}`);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Billing</h1>
      <div className="card p-5 text-sm">Current plan: <b className="capitalize">{u.plan}</b> · {u.runs}/{u.maxRuns} runs this month · {u.prompts}/{u.maxPrompts} prompts</div>
      <p className="text-sm text-neutral-500">Use the same email as your account ({user!.email}) at checkout. Your plan activates once Stripe confirms the payment to our server, which can take a few moments.</p>
      <div className="grid gap-4 md:grid-cols-3">{plans.filter(p => p.id !== "free").map(p => (
        <div key={p.id} className="card p-5"><h3>{p.name}</h3><div className="mt-2 text-3xl font-semibold">{p.price}</div><ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-neutral-400">{p.perks.map(k => <li key={k}>{k}</li>)}</ul>
          {u.plan === p.id ? <div className="mt-4 text-sm text-accent-ink">Current plan</div> : <a className="btn-white mt-4" href={`${p.link}?prefilled_email=${encodeURIComponent(user!.email ?? "")}`}>Upgrade</a>}</div>))}</div>
      <Link href="/pricing" className="text-sm underline text-neutral-400">Compare all plans</Link>
    </div>
  );
}
