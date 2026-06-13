"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { submitCodeSchema } from "@coderrpg/shared";
import { Play, Skull } from "lucide-react";
import { getAccessToken, getUserIdFromToken } from "../lib/supabaseClient";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="grid h-[420px] place-items-center bg-canvas font-mono text-steel">Loading editor</div>
});

export function ChallengePanel({ challenge, onAccepted, onDiagnosis }) {
  const [code, setCode] = useState(challenge?.starterCode || "");
  const [status, setStatus] = useState("Ready");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    if (challenge) {
      setCode(challenge.starterCode || "");
    }
  }, [challenge]);

  useEffect(() => {
    let socket;
    getAccessToken().then((token) => {
      const userId = getUserIdFromToken(token);
      socket = io(process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787", {
        auth: { token, userId }
      });
      socket.on("submission:judged", (payload) => {
        setEvents((items) => [`Judged: ${payload.accepted ? "accepted" : "failed"}`, ...items].slice(0, 4));
      });
      socket.on("progression:updated", (payload) => {
        onAccepted(payload.xp || 0);
      });
      socket.on("diagnosis:ready", (payload) => {
        onDiagnosis(payload);
      });
    });
    return () => socket?.close();
  }, [onAccepted, onDiagnosis]);

  async function submit() {
    setStatus("Submitting to Judge0");
    const token = await getAccessToken();
    if (!token) {
      setStatus("Sign in first");
      return;
    }

    const payload = submitCodeSchema.parse({
      challengeId: challenge.id,
      skillId: challenge.skillId,
      languageKey: challenge.languageKey || "javascript",
      code
    });

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787"}/v1/submissions`, {
      method: "POST",
      headers: {
        authorization: `Bearer ${token}`,
        "content-type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (!response.ok) {
      setStatus(result.error || "Submission failed");
      return;
    }

    setStatus(result.accepted ? "Accepted. XP awarded." : "Failed. Diagnosis queued.");
    if (!result.accepted) {
      onDiagnosis({
        rootCause: "Pending diagnosis",
        confidence: 0.4,
        explanation: "Repeated failure detected. AI diagnosis will look for the smallest misconception.",
        suggestedSkills: [challenge.skillId],
        nextAction: "hint"
      });
    }
  }

  if (!challenge) {
    return (
      <div id="challenge" className="flex flex-col h-[520px] items-center justify-center border border-zinc-800/80 bg-zinc-950/90 rounded-2xl p-6 text-center text-zinc-500 font-mono text-sm shadow-2xl">
        <Play className="h-8 w-8 text-zinc-700 animate-pulse mb-3" />
        No active challenge selected. Choose a skill node.
      </div>
    );
  }

  return (
    <div id="challenge" className="overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/90 shadow-2xl shadow-red-950/5">
      <div className="grid gap-4 border-b border-zinc-900 p-5 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-red-500 font-bold">
            {challenge.difficulty === "boss" ? "Boss Battle" : "Challenge"}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-zinc-100">{challenge.title}</h2>
          <p className="mt-3 max-w-3xl text-zinc-400 text-sm leading-relaxed">{challenge.prompt}</p>
        </div>
        <button
          onClick={submit}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-6 font-semibold text-white hover:bg-red-500 transition-colors shadow-lg shadow-red-900/20 active:translate-y-px"
        >
          {challenge.difficulty === "boss" ? <Skull className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          Run Sandbox
        </button>
      </div>
      <div className="grid gap-0 md:grid-cols-[1fr_320px]">
        <div className="min-h-[420px] border-b border-zinc-900 md:border-b-0 md:border-r border-zinc-900">
          <MonacoEditor
            height="520px"
            defaultLanguage="javascript"
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              padding: { top: 18 },
              scrollBeyondLastLine: false
            }}
          />
        </div>
        <aside className="p-5 bg-zinc-950/40">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 font-bold">Public Tests</p>
          <div className="mt-4 grid gap-3">
            {challenge.publicTests.map((test) => (
              <div key={`${test.input}-${test.expected}`} className="rounded-xl border border-zinc-900 bg-zinc-950/80 p-3.5 font-mono text-[11px] leading-relaxed">
                <p className="text-zinc-500">input: {test.input}</p>
                <p className="mt-1 text-zinc-200">expected: {test.expected}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 font-mono text-xs font-bold uppercase tracking-wider text-red-500">{status}</p>
          <div className="mt-4 grid gap-2 text-xs text-zinc-400 font-mono">
            {events.map((event) => (
              <p key={event} className="rounded-xl border border-zinc-900 bg-zinc-900/30 px-3.5 py-2.5">{event}</p>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
