import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
import { publicOrigin } from "@/lib/origin";
export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = publicOrigin(req);
  const code = url.searchParams.get("code");
  let next = url.searchParams.get("next") || "/dashboard";
  if (!next.startsWith("/") || next.startsWith("//")) next = "/dashboard";
  if (code) {
    const sb = await supabaseServer();
    const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }
  // Link opened in another browser or expired: the person can sign in directly.
  return NextResponse.redirect(new URL("/login?notice=link", origin));
}
