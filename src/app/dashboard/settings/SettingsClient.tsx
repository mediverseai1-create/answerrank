"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function SettingsClient({ brand }: { brand: { name: string; domain: string | null; competitors: string[] } | null }) {
  const router = useRouter();
  const [name, setName] = useState(brand?.name ?? ""), [domain, setDomain] = useState(brand?.domain ?? ""), [comp, setComp] = useState((brand?.competitors ?? []).join(", ")), [msg, setMsg] = useState("");
  async function save(e: React.FormEvent) {
    e.preventDefault(); const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const competitors = comp.split(",").map(s => s.trim()).filter(Boolean).slice(0, 20);
    const { error } = await sb.from("brands").upsert({ user_id: user!.id, name: name.trim(), domain: domain.trim() || null, competitors }, { onConflict: "user_id" });
    setMsg(error ? error.message : "Saved."); router.refresh();
  }
  return (
    <form onSubmit={save} className="max-w-lg space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <label className="block text-sm text-neutral-400">Brand name<input className="input mt-1" required value={name} onChange={e => setName(e.target.value)} /></label>
      <label className="block text-sm text-neutral-400">Domain (optional)<input className="input mt-1" placeholder="example.com" value={domain} onChange={e => setDomain(e.target.value)} /></label>
      <label className="block text-sm text-neutral-400">Competitors (comma-separated)<input className="input mt-1" value={comp} onChange={e => setComp(e.target.value)} /></label>
      {msg && <p className="text-sm text-accent-ink">{msg}</p>}<button className="btn-white">Save</button>
    </form>
  );
}
