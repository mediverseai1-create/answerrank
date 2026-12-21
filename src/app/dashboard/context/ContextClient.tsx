"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
const cats = ["Company", "Audience", "Competitor", "Offerings", "Strategy", "Execution"];
export default function ContextClient({ items }: { items: { id: string; category: string; title: string; body: string }[] }) {
  const router = useRouter(); const [f, setF] = useState({ category: cats[0], title: "", body: "" }), [err, setErr] = useState("");
  async function add(e: React.FormEvent) {
    e.preventDefault(); const sb = supabaseBrowser(); const { data: { user } } = await sb.auth.getUser();
    const { error } = await sb.from("context_items").insert({ ...f, user_id: user!.id });
    if (error) setErr(error.message); else { setF({ ...f, title: "", body: "" }); setErr(""); router.refresh(); }
  }
  async function del(id: string) { await supabaseBrowser().from("context_items").delete().eq("id", id); router.refresh(); }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Context Manager</h1>
      <form onSubmit={add} className="card space-y-3 p-5">
        <select className="input" value={f.category} onChange={e => setF({ ...f, category: e.target.value })}>{cats.map(c => <option key={c}>{c}</option>)}</select>
        <input className="input" required placeholder="Title" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} />
        <textarea className="input min-h-24" required placeholder="What should the AI Marketer know?" value={f.body} onChange={e => setF({ ...f, body: e.target.value })} />
        {err && <p className="text-sm text-red-400">{err}</p>}<button className="btn-white">Add context</button>
      </form>
      {cats.map(c => { const list = items.filter(i => i.category === c); return list.length ? <div key={c}><h2 className="mb-2 text-sm text-neutral-500">{c}</h2>{list.map(i => <div key={i.id} className="card mb-2 flex justify-between gap-4 p-4"><div><div>{i.title}</div><p className="text-sm text-neutral-400">{i.body}</p></div><button className="text-sm text-red-400" onClick={() => del(i.id)}>Remove</button></div>)}</div> : null; })}
    </div>
  );
}
