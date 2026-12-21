import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(req: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const toLogin = () => NextResponse.redirect(new URL("/login", req.url));
  if (!url || !key) return toLogin();
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => { list.forEach(c => req.cookies.set(c.name, c.value)); res = NextResponse.next({ request: req }); list.forEach(c => res.cookies.set(c.name, c.value, c.options)); },
    },
  });
  const { data } = await supabase.auth.getUser();
  return data.user ? res : toLogin();
}
export const config = { matcher: ["/dashboard/:path*"] };
