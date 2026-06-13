"use client";

import { levelFromXp, xpForLevel } from "@coderrpg/shared";
import { Trophy } from "lucide-react";

export function ProgressPanel({ xp, diagnosis }) {
  const level = levelFromXp(xp);
  const current = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const progress = Math.round(((xp - current) / (next - current)) * 100);

  return (
    <div className="h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-red-500 font-bold">Progression</p>
            <h2 className="mt-2 text-2xl font-semibold text-zinc-100">Level {level}</h2>
          </div>
          <Trophy className="h-8 w-8 text-red-500" />
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-zinc-900">
          <div className="h-full bg-red-600 shadow-[0_0_10px_#ef4444]" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] text-zinc-500">
          <span>{xp} XP</span>
          <span>{next} XP</span>
        </div>
      </div>
      
      <div className="mt-6">
        <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
          <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-2.5">
            <p className="text-base text-zinc-100 font-bold">3</p>
            <p className="text-[10px] text-zinc-500">quests</p>
          </div>
          <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-2.5">
            <p className="text-base text-zinc-100 font-bold">2</p>
            <p className="text-[10px] text-zinc-500">streak</p>
          </div>
          <div className="rounded-xl border border-zinc-900 bg-zinc-950 p-2.5">
            <p className="text-base text-zinc-100 font-bold">1</p>
            <p className="text-[10px] text-zinc-500">boss</p>
          </div>
        </div>
        
        {diagnosis ? (
          <div className="mt-5 rounded-xl border border-red-500/20 bg-red-950/10 p-4 shadow-lg shadow-red-950/5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-500 font-bold">Diagnosis</p>
            <p className="mt-2 text-xs leading-5 text-zinc-300">{diagnosis.explanation}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
