import { supabaseServer } from "@/lib/supabase/server";
import SettingsClient from "./SettingsClient";
export default async function Settings() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  const { data } = await sb.from("brands").select("*").eq("user_id", user!.id).maybeSingle();
  return <SettingsClient brand={data} />;
}
