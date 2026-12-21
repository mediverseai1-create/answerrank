import { planLimits } from "@/lib/site";
import type { SupabaseClient } from "@supabase/supabase-js";
export async function getUsage(sb: SupabaseClient, userId: string) {
  const { data: sub } = await sb.from("subscriptions").select("plan,status").eq("user_id", userId).maybeSingle();
  const plan = sub && sub.status === "active" ? sub.plan : "free";
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const [{ count: prompts }, { count: runs }] = await Promise.all([
    sb.from("prompts").select("id", { count: "exact", head: true }).eq("user_id", userId),
    sb.from("runs").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("created_at", start.toISOString()),
  ]);
  const lim = planLimits[plan] ?? planLimits.free;
  return { plan, prompts: prompts ?? 0, runs: runs ?? 0, ...{ maxPrompts: lim.prompts, maxRuns: lim.runs } };
}
