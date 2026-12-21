import { supabaseServer } from "@/lib/supabase/server";
import ContextClient from "./ContextClient";
export default async function Context() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const { data } = await sb.from("context_items").select("*").eq("user_id", user!.id).order("created_at", { ascending: false });
  return <ContextClient items={data ?? []} />;
}
