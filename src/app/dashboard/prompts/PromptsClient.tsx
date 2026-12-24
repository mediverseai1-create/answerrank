"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type P = { id: string; text: string }; type R = { id: string; prompt_id: string; mentioned: boolean; position: number | null; sentiment: string | null; competitors_mentioned: string[]; answer: string; created_at: string };

export default function PromptsClient({ prompts, runs }: { prompts: P[]; runs: R[] }) {
  const router = useRouter();
  const [text, setText] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState<string | null>(null), [open, setOpen] = useState<string | null>(null);
  async function call(url: string, init: RequestInit, key: string) {
    setBusy(key); setErr("");
    try {
      const r = await fetch(url, { ...init, headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(90000) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) setErr(j.error || "Something went wrong."); else router.refresh();
      return r.ok;
    } catch { setErr("The request timed out. Please try again."); return false; }
    finally { setBusy(null); }
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Prompts</h1>
      <form className="flex flex-col sm:flex-row gap-2" onSubmit={async e => { e.preventDefault(); if (await call("/api/prompts", { method: "POST", body: JSON.stringify({ text }) }, "add")) setText(""); }}>
        <input className="input" placeholder="e.g. What are the best project management tools for small teams?" value={text} onChange={e => setText(e.target.value)} />
        <button className="btn-white whitespace-nowrap" disabled={busy === "add"}>Add prompt</button>
      </form>
      {err && <p className="text-sm text-red-400">{err}</p>}
      {prompts.length === 0 && <p className="text-sm text-neutral-500">No prompts yet. Add a question your customers might ask an AI assistant.</p>}
      {prompts.map(p => {
        const rs = runs.filter(r => r.prompt_id === p.id), last = rs[0];
        return (
          <div key={p.id} className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><div>{p.text}</div>
                <div className="mt-1 text-xs text-neutral-500">{last ? <>Last run: {last.mentioned ? `mentioned${last.position ? ` (#${last.position})` : ""}` : "not mentioned"}{last.sentiment ? ` · ${last.sentiment}` : ""}{last.competitors_mentioned.length ? ` · rivals: ${last.competitors_mentioned.join(", ")}` : ""} · {rs.length} run(s)</> : "Never run"}</div></div>
              <div className="flex gap-2">
                <button className="btn-white" disabled={busy === p.id} onClick={() => call("/api/prompts/run", { method: "POST", body: JSON.stringify({ promptId: p.id }) }, p.id)}>{busy === p.id ? "Running…" : "Run"}</button>
                {last && <button className="btn-ghost border border-line rounded-lg" onClick={() => setOpen(open === p.id ? null : p.id)}>Answer</button>}
                <button className="btn-ghost text-red-400" onClick={() => confirm("Delete this prompt and its runs?") && call("/api/prompts?id=" + p.id, { method: "DELETE" }, "del")}>Delete</button>
              </div>
            </div>
            {open === p.id && last && <pre className="mt-4 whitespace-pre-wrap text-sm text-neutral-300 font-sans">{last.answer}</pre>}
          </div>
        );
      })}
    </div>
  );
}
