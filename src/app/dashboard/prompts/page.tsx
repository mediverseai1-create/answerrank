import { supabaseServer } from "@/lib/supabase/server";
import PromptsClient from "./PromptsClient";
export default async function Prompts() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const [{ data: prompts }, { data: runs }] = await Promise.all([
    sb.from("prompts").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }),
    sb.from("runs").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(200),
  ]);
  return <PromptsClient prompts={prompts ?? []} runs={runs ?? []} />;
}
