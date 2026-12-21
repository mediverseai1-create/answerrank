import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/Chrome";
import { supabaseServer } from "@/lib/supabase/server";
import SignOut from "@/components/SignOut";

const nav = [["Overview", "/dashboard"], ["Prompts", "/dashboard/prompts"], ["AI Marketer", "/dashboard/marketer"], ["Context", "/dashboard/context"], ["Billing", "/dashboard/billing"], ["Settings", "/dashboard/settings"]];

export default async function Layout({ children }: { children: React.ReactNode }) {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  return (
    <div className="min-h-screen md:grid md:grid-cols-[220px_1fr]">
      <aside className="border-b md:border-b-0 md:border-r border-line p-4 md:min-h-screen">
        <Logo />
        <nav className="mt-6 flex gap-1 overflow-x-auto md:flex-col">{nav.map(([n, h]) => <Link key={h} href={h} className="rounded-lg px-3 py-2 text-sm text-neutral-400 hover:bg-white/5 hover:text-white whitespace-nowrap">{n}</Link>)}</nav>
        <div className="mt-6 hidden md:block text-xs text-neutral-600 break-all">{user.email}<SignOut /></div>
      </aside>
      <main className="p-6 md:p-10">{children}</main>
    </div>
  );
}
