import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { gemini } from "@/lib/gemini";
import { getUsage } from "@/lib/usage";

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const body = z.object({ request: z.string().trim().min(8).max(1000) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Describe what you want (8+ characters)." }, { status: 400 });
  const u = await getUsage(sb, user.id);
  if (u.plan === "free") return NextResponse.json({ error: "The AI Marketer is available on paid plans." }, { status: 402 });

  const [{ data: brand }, { data: ctx }, { data: runs }] = await Promise.all([
    sb.from("brands").select("*").eq("user_id", user.id).maybeSingle(),
    sb.from("context_items").select("category,title,body").eq("user_id", user.id).limit(30),
    sb.from("runs").select("mentioned,competitors_mentioned,prompts(text)").eq("user_id", user.id).order("created_at", { ascending: false }).limit(25),
  ]);
  if (!brand) return NextResponse.json({ error: "Add your brand in Settings first." }, { status: 400 });
  const gaps = (runs ?? []).filter(r => !r.mentioned).map((r: any) => `- "${r.prompts?.text}" (rivals named: ${(r.competitors_mentioned || []).join(", ") || "none"})`).join("\n") || "None recorded yet.";
  const prompt = `You are the AI Marketer for ${brand.name}${brand.domain ? ` (${brand.domain})` : ""}.\nBrand context:\n${(ctx ?? []).map(c => `[${c.category}] ${c.title}: ${c.body}`).join("\n") || "(none provided)"}\n\nQuestions where the brand was NOT mentioned in recent AI answers:\n${gaps}\n\nTask: ${body.data.request}\n\nUse only facts from the context; do not invent statistics or claims. Mark anything you are unsure of as [verify].`;
  try {
    const output = (await gemini(prompt + "\nDo not use emojis or long dashes.")).replace(/\s*\u2014\s*/g, ", ").replace(/\p{Extended_Pictographic}/gu, "");
    const { data } = await sb.from("drafts").insert({ user_id: user.id, request: body.data.request, output }).select().single();
    return NextResponse.json({ draft: data });
  } catch (e) { console.error(e); return NextResponse.json({ error: "The AI engine is busy. Please try again." }, { status: 502 }); }
}
