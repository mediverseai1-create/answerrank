import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
import { getUsage } from "@/lib/usage";

export async function POST(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const body = z.object({ text: z.string().trim().min(8).max(300) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Enter a question of 8 to 300 characters." }, { status: 400 });
  const u = await getUsage(sb, user.id);
  if (u.prompts >= u.maxPrompts) return NextResponse.json({ error: `Your ${u.plan} plan allows ${u.maxPrompts} tracked prompts. Upgrade to add more.` }, { status: 402 });
  const { data, error } = await sb.from("prompts").insert({ user_id: user.id, text: body.data.text }).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ prompt: data });
}
export async function DELETE(req: Request) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await sb.from("prompts").delete().eq("id", id).eq("user_id", user.id);
  return NextResponse.json({ ok: true });
}
