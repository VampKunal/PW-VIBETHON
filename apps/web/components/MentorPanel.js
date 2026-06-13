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
        challengeId: selectedChallenge.id,
        skillId: selectedChallenge.skillId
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
    <section id="mentor" className="rounded-lg border border-alloy/70 bg-graphite/80 p-5">
      <div className="flex items-center gap-3">
        <Brain className="h-5 w-5 text-amber" />
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Mentor</p>
          <h2 className="text-xl font-semibold">Socratic assist</h2>
        </div>
      </div>
      <p className="mt-4 rounded border border-alloy/70 bg-canvas p-4 text-sm leading-6 text-steel">
        {reply}
      </p>
      <form onSubmit={askMentor} className="mt-4 grid gap-3">
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="I keep failing when..."
          className="min-h-24 resize-none rounded border border-alloy bg-canvas p-3 text-sm text-mist outline-none focus:border-amber"
        />
        <button
          disabled={busy || !message.trim()}
          className="min-h-11 rounded bg-amber px-4 font-semibold text-canvas disabled:cursor-not-allowed disabled:opacity-50 active:translate-y-px"
        >
          {busy ? "Thinking" : "Ask mentor"}
        </button>
      </form>
    </section>
  );
}
