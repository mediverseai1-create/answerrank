"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Logo } from "./Chrome";

type Mode = "login" | "signup" | "forgot" | "reset";
const titles = { login: "Sign in", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" };

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [email, setEmail] = useState(""), [password, setPassword] = useState("");
  const [msg, setMsg] = useState<{ t: "err" | "ok"; s: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL) throw new Error("Supabase is not configured yet (missing environment variables).");
      const sb = supabaseBrowser();
      const origin = window.location.origin;
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.push("/dashboard"); router.refresh();
      } else if (mode === "signup") {
        if (password.length < 8) throw new Error("Use at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback` } }); if (error) throw error;
        if (data.session) { router.push("/dashboard"); router.refresh(); } else setMsg({ t: "ok", s: "Check your email to confirm your account." });
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg({ t: "ok", s: "If that email exists, a reset link is on its way." });
      } else {
        if (password.length < 8) throw new Error("Use at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.push("/dashboard");
      }
    } catch (err) { setMsg({ t: "err", s: (err as Error).message }); }
    setBusy(false);
  }

  return (
    <main className="hero-glow flex min-h-screen flex-col items-center justify-center px-4">
      <Logo />
      <form onSubmit={submit} className="card mt-8 w-full max-w-sm space-y-4 p-6">
        <h1 className="text-xl font-semibold">{titles[mode]}</h1>
        {mode !== "reset" && <input className="input" type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />}
        {mode !== "forgot" && <input className="input" type="password" required placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />}
        {msg && <p className={`text-sm ${msg.t === "err" ? "text-red-400" : "text-accent-ink"}`}>{msg.s}</p>}
        <button disabled={busy} className="btn-white w-full disabled:opacity-50">{busy ? "Please wait…" : titles[mode]}</button>
        <div className="flex justify-between text-sm text-neutral-500">
          {mode === "login" && <><Link href="/signup" className="hover:text-white">Create account</Link><Link href="/forgot-password" className="hover:text-white">Forgot password?</Link></>}
          {mode === "signup" && <Link href="/login" className="hover:text-white">Already have an account? Sign in</Link>}
          {mode === "forgot" && <Link href="/login" className="hover:text-white">Back to sign in</Link>}
        </div>
      </form>
    </main>
  );
}
