import { supabaseServer } from "@/lib/supabase/server";
import MarketerClient from "./MarketerClient";
export default async function Marketer() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const { data } = await sb.from("drafts").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(20);
  return <MarketerClient drafts={data ?? []} />;
}
