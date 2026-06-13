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
  const [code, setCode] = useState(challenge.starterCode);
  const [status, setStatus] = useState("Ready");
  const [events, setEvents] = useState([]);

  useEffect(() => {
    setCode(challenge.starterCode);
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
      languageId: challenge.languageId,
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

  return (
    <section id="challenge" className="overflow-hidden rounded-lg border border-alloy/70 bg-graphite/90">
      <div className="grid gap-4 border-b border-alloy/70 p-5 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber">
            {challenge.difficulty === "boss" ? "Boss Battle" : "Challenge"}
          </p>
          <h2 className="mt-2 text-3xl font-semibold">{challenge.title}</h2>
          <p className="mt-3 max-w-3xl text-steel">{challenge.prompt}</p>
        </div>
        <button
          onClick={submit}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-amber px-5 font-semibold text-canvas active:translate-y-px"
        >
          {challenge.difficulty === "boss" ? <Skull className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          Run in Judge0
        </button>
      </div>
      <div className="grid gap-0 md:grid-cols-[1fr_320px]">
        <div className="min-h-[420px] border-b border-alloy/70 md:border-b-0 md:border-r">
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
        <aside className="p-5">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Public Tests</p>
          <div className="mt-4 grid gap-3">
            {challenge.publicTests.map((test) => (
              <div key={`${test.input}-${test.expected}`} className="rounded border border-alloy/70 bg-canvas p-3 font-mono text-xs">
                <p className="text-steel">input: {test.input}</p>
                <p className="mt-1 text-mist">expected: {test.expected}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 font-mono text-sm text-amber">{status}</p>
          <div className="mt-4 grid gap-2 text-sm text-steel">
            {events.map((event) => (
              <p key={event} className="rounded border border-alloy/50 px-3 py-2">{event}</p>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
