import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { getUsage } from "@/lib/usage";
import { gemini } from "@/lib/gemini";

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const body = z.object({ promptId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });

  const [{ data: prompt }, { data: brand }] = await Promise.all([
    sb.from("prompts").select("*").eq("id", body.data.promptId).eq("user_id", user.id).maybeSingle(),
    sb.from("brands").select("*").eq("user_id", user.id).maybeSingle(),
  ]);
  if (!prompt) return NextResponse.json({ error: "Prompt not found" }, { status: 404 });
  if (!brand) return NextResponse.json({ error: "Add your brand in Settings first." }, { status: 400 });
  const u = await getUsage(sb, user.id);
  if (u.runs >= u.maxRuns) return NextResponse.json({ error: `Monthly run limit reached on the ${u.plan} plan.` }, { status: 402 });

  let answer: string;
  try { answer = await gemini(`Answer this question as a helpful assistant would, naming specific brands or products where relevant and mentioning sources if you know them:\n\n${prompt.text}`); }
  catch (e) { console.error(e); return NextResponse.json({ error: "The AI engine is busy. Please run this prompt again." }, { status: 502 }); }

  // Deterministic detection (no AI guessing for the numbers).
  const lower = answer.toLowerCase();
  const names: string[] = [brand.name, ...(brand.domain ? [brand.domain] : [])];
  const hit = (n: string) => new RegExp(esc(n.toLowerCase())).test(lower);
  const mentioned = names.some(hit);
  const rivals: string[] = (brand.competitors as string[]).filter(hit);
  const idx = (n: string) => lower.indexOf(n.toLowerCase());
  const all = [...(mentioned ? [{ n: brand.name, i: Math.min(...names.filter(hit).map(idx)) }] : []), ...rivals.map(n => ({ n, i: idx(n) }))].sort((a, b) => a.i - b.i);
  const position = mentioned ? all.findIndex(x => x.n === brand.name) + 1 : null;
  const sources = Array.from(new Set(answer.match(/https?:\/\/[^\s)\]]+|\b[a-z0-9-]+\.(?:com|org|net|io|co)\b/gi) ?? [])).slice(0, 8);

  // AI is used only to classify tone; failure is non-fatal.
  let sentiment: string | null = null;
  if (mentioned) {
    try {
      const j = JSON.parse(await gemini(`Classify how the text below describes "${brand.name}". Reply JSON {"sentiment":"positive"|"neutral"|"negative"}.\n\n${answer}`, true));
      if (["positive", "neutral", "negative"].includes(j.sentiment)) sentiment = j.sentiment;
    } catch {}
  }
  const { data: run, error } = await sb.from("runs").insert({ user_id: user.id, prompt_id: prompt.id, answer, mentioned, position, competitors_mentioned: rivals, sentiment, sources }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ run });
}
