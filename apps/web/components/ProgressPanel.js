"use client";

import { levelFromXp, xpForLevel } from "@coderrpg/shared";
import { Trophy } from "lucide-react";

export function ProgressPanel({ xp, diagnosis }) {
  const level = levelFromXp(xp);
  const current = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const progress = Math.round(((xp - current) / (next - current)) * 100);

  return (
    <section className="rounded-lg border border-alloy/70 bg-graphite/80 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Progression</p>
          <h2 className="mt-2 text-2xl font-semibold">Level {level}</h2>
        </div>
        <Trophy className="h-8 w-8 text-amber" />
      </div>
      <div className="mt-5 h-2 overflow-hidden rounded-full bg-canvas">
        <div className="h-full bg-amber" style={{ width: `${progress}%` }} />
      </div>
      <div className="mt-3 flex justify-between font-mono text-xs text-steel">
        <span>{xp} XP</span>
        <span>{next} XP</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center font-mono text-xs">
        <div className="rounded border border-alloy/70 p-3">
          <p className="text-lg text-mist">3</p>
          <p className="text-steel">quests</p>
        </div>
        <div className="rounded border border-alloy/70 p-3">
          <p className="text-lg text-mist">2</p>
          <p className="text-steel">streak</p>
        </div>
        <div className="rounded border border-alloy/70 p-3">
          <p className="text-lg text-mist">1</p>
          <p className="text-steel">boss</p>
        </div>
      </div>
      {diagnosis ? (
        <div className="mt-5 rounded border border-amber/50 bg-amber/10 p-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Diagnosis</p>
          <p className="mt-2 text-sm leading-6 text-mist">{diagnosis.explanation}</p>
        </div>
      ) : null}
    </section>
  );
}
