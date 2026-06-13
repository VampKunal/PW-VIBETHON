"use client";

import { useState } from "react";
import { createBrowserSupabase } from "../lib/supabaseClient";

export function AuthPanel() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Use magic link auth for easiest setup.");

  async function signIn(event) {
    event.preventDefault();
    try {
      const supabase = createBrowserSupabase();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/`
        }
      });
      setStatus(error ? error.message : "Magic link sent. Check inbox.");
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <form onSubmit={signIn} className="rounded-lg border border-alloy/70 bg-graphite/80 p-5">
      <label className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Auth</label>
      <div className="mt-4 flex gap-2">
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          type="email"
          placeholder="you@example.com"
          className="min-h-11 min-w-0 flex-1 rounded border border-alloy bg-canvas px-3 text-sm text-mist outline-none focus:border-amber"
        />
        <button className="min-h-11 rounded bg-amber px-4 text-sm font-semibold text-canvas active:translate-y-px">
          Link
        </button>
      </div>
      <p className="mt-3 text-sm text-steel">{status}</p>
    </form>
  );
}
