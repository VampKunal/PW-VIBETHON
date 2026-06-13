"use client";

import { useState } from "react";
import { Brain } from "lucide-react";
import { getAccessToken } from "../lib/supabaseClient";

export function MentorPanel({ selectedChallenge }) {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("Ask for a hint. Mentor will guide, not solve first.");
  const [busy, setBusy] = useState(false);

  async function askMentor(event) {
    event.preventDefault();
    const token = await getAccessToken();
    if (!token) {
      setReply("Sign in first so memory can attach to your skill state.");
      return;
    }

    setBusy(true);
    setReply("");

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787"}/v1/mentor`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json"
      },
      body: JSON.stringify({
        message,
        challengeId: selectedChallenge?.id || "",
        skillId: selectedChallenge?.skillId || ""
      })
    });

    if (!response.ok || !response.body) {
      const result = await response.json().catch(() => ({}));
      setReply(result.error || "Mentor unavailable.");
      setBusy(false);
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let text = "";
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      text += decoder.decode(value);
      setReply(text.replaceAll("event: mentor", "").replaceAll("data:", "").trim());
    }
    setBusy(false);
  }

  return (
    <div className="h-full flex flex-col justify-between" id="mentor">
      <div>
        <div className="flex items-center gap-3">
          <Brain className="h-5 w-5 text-red-500" />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 font-bold">Mentor</p>
            <h2 className="text-xl font-semibold text-zinc-100">Socratic Assist</h2>
          </div>
        </div>
        <p className="mt-4 rounded-xl border border-zinc-900 bg-zinc-950 p-4 text-xs leading-relaxed text-zinc-400">
          {reply}
        </p>
      </div>
      <form onSubmit={askMentor} className="mt-4 grid gap-3">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="I keep failing because my loops aren't exit condition..."
          className="min-h-24 resize-none rounded-xl border border-zinc-850 bg-zinc-900/60 p-3 text-xs text-zinc-100 outline-none focus:border-red-500/50 transition-colors"
        />
        <button
          disabled={busy || !message.trim()}
          className="min-h-11 rounded-xl bg-red-600 px-4 font-semibold text-white hover:bg-red-500 transition-all shadow-lg shadow-red-900/20 disabled:cursor-not-allowed disabled:opacity-50 active:translate-y-px"
        >
          {busy ? "Thinking..." : "Ask mentor"}
        </button>
      </form>
    </div>
  );
}
