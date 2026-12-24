import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { publicOrigin } from "@/lib/origin";

export async function proxy(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const path = req.nextUrl.pathname;
  const isPrivate = path.startsWith("/dashboard");
  const go = (to: string) => NextResponse.redirect(new URL(to, publicOrigin(req)));
  if (!url || !key) return isPrivate ? go("/login") : NextResponse.next();
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => { list.forEach(c => req.cookies.set(c.name, c.value)); res = NextResponse.next({ request: req }); list.forEach(c => res.cookies.set(c.name, c.value, c.options)); },
    },
  });
  const { data } = await supabase.auth.getUser();
  if (isPrivate) return data.user ? res : go("/login");
  if (data.user) {
    const plan = req.nextUrl.searchParams.get("plan");
    return go(plan ? `/dashboard/billing?plan=${encodeURIComponent(plan)}` : "/dashboard");
  }
  return res;
}
export const config = { matcher: ["/dashboard/:path*", "/login", "/signup"] };
