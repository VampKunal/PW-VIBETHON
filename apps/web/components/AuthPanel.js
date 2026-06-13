"use client";

import { useState, useEffect } from "react";
import { createBrowserSupabase, getAccessToken } from "../lib/supabaseClient";

export function AuthPanel() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Use magic link or click Guest Login for offline testing.");
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    async function checkUser() {
      const token = await getAccessToken();
      if (token) {
        if (token.startsWith("mock-jwt-token-for-")) {
          setUserEmail("guest-coder@rpg.dev");
        } else {
          try {
            const supabase = createBrowserSupabase();
            const { data } = await supabase.auth.getUser();
            if (data?.user) {
              setUserEmail(data.user.email);
            }
          } catch {}
        }
      }
    }
    checkUser();
  }, []);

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

  function guestLogin() {
    if (typeof window !== "undefined") {
      const mockUserUuid = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
      window.localStorage.setItem("mock_session_token", `mock-jwt-token-for-${mockUserUuid}`);
      window.location.reload();
    }
  }

  if (userEmail) {
    return (
      <div className="h-full flex flex-col justify-between">
        <div>
          <label className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 font-bold">Identity Guild</label>
          <p className="mt-4 text-zinc-100 text-sm font-semibold">
            Logged in as:
          </p>
          <p className="mt-1 text-xs text-red-400 font-mono select-all">
            {userEmail}
          </p>
        </div>
        <button
          onClick={() => {
            if (typeof window !== "undefined") {
              window.localStorage.removeItem("mock_session_token");
              try {
                const supabase = createBrowserSupabase();
                supabase.auth.signOut();
              } catch {}
              window.location.reload();
            }
          }}
          className="mt-6 min-h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-800 transition-all active:translate-y-px"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={signIn} className="h-full flex flex-col justify-between">
      <div>
        <label className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 font-bold">Identity Guild</label>
        <p className="mt-2 text-zinc-400 text-xs leading-relaxed">
          Sign up or log in to track your BKT skill mastery, sm2 intervals, and award quests.
        </p>
      </div>
      <div className="mt-6 space-y-3">
        <div className="flex gap-2">
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="you@domain.com"
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-zinc-850 bg-zinc-900/60 px-4 text-sm text-zinc-100 outline-none focus:border-red-500/50 transition-colors"
          />
          <button type="submit" className="min-h-11 rounded-xl bg-red-600 px-5 text-sm font-semibold text-white hover:bg-red-500 transition-colors shadow-lg shadow-red-900/20 active:translate-y-px">
            Link
          </button>
        </div>
        
        <button
          type="button"
          onClick={guestLogin}
          className="w-full min-h-11 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-zinc-300 hover:text-white hover:border-zinc-700 transition-all active:translate-y-px"
        >
          Guest Login (Offline Bypass)
        </button>

        <p className="text-[10px] text-zinc-500 font-mono leading-tight">{status}</p>
      </div>
    </form>
  );
}
