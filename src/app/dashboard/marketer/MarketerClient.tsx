"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function MarketerClient({ drafts }: { drafts: { id: string; request: string; output: string }[] }) {
  const router = useRouter(); const [q, setQ] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  async function go(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      const r = await fetch("/api/marketer", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ request: q }), signal: AbortSignal.timeout(90000) });
      const j = await r.json().catch(() => ({})); if (!r.ok) setErr(j.error || "The draft could not be created."); else { setQ(""); router.refresh(); }
    } catch { setErr("The request timed out. Please try again."); }
    setBusy(false);
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">AI Marketer</h1>
      <p className="text-sm text-neutral-500">Drafts use your brand context and the questions where you were missing. Review everything before publishing.</p>
      <form onSubmit={go} className="space-y-3"><textarea className="input min-h-28" placeholder="e.g. Draft a page answering the question where we are missing from AI answers." value={q} onChange={e => setQ(e.target.value)} /><button className="btn-white" disabled={busy}>{busy ? "Drafting…" : "Draft"}</button></form>
      {err && <p className="text-sm text-red-400">{err}</p>}
      {drafts.map(d => <div key={d.id} className="card p-5"><div className="text-sm text-neutral-500">{d.request}</div><pre className="mt-3 whitespace-pre-wrap font-sans text-sm text-neutral-200">{d.output}</pre></div>)}
    </div>
  );
}
