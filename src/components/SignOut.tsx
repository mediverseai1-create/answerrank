"use client";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function SignOut() {
  const r = useRouter();
  return <button className="mt-2 block text-sm text-neutral-400 hover:text-white" onClick={async () => { await supabaseBrowser().auth.signOut(); r.push("/"); r.refresh(); }}>Sign out</button>;
}
