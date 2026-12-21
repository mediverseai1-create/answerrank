import { supabaseServer } from "@/lib/supabase/server";
const q = (s: unknown) => `"${String(s ?? "").replace(/"/g, '""').replace(/^([=+\-@])/, "'$1")}"`;
export async function GET() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const { data } = await sb.from("runs").select("created_at,engine,mentioned,position,sentiment,competitors_mentioned,prompts(text)").eq("user_id", user.id).order("created_at", { ascending: false });
  const rows = (data ?? []).map((r: any) => [r.created_at, r.engine, r.prompts?.text, r.mentioned, r.position, r.sentiment, (r.competitors_mentioned || []).join("; ")].map(q).join(","));
  return new Response(["date,engine,prompt,mentioned,position,sentiment,competitors", ...rows].join("\n"), { headers: { "content-type": "text/csv", "content-disposition": "attachment; filename=answerrank-runs.csv" } });
}
