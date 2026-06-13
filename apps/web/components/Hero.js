"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Flame } from "lucide-react";
import { SquigglyText } from "./ui/SquigglyText";
import { Sparkles } from "./ui/Sparkles";
import { BackgroundBeams } from "./ui/BackgroundBeams";

export function Hero() {
  return (
    <section className="relative mx-auto grid min-h-[85dvh] w-full max-w-[1500px] grid-cols-1 items-center gap-10 px-4 py-20 md:grid-cols-[1.1fr_.9fr] md:px-8 md:py-28 overflow-hidden">
      {/* Background effects */}
      <BackgroundBeams />
      <Sparkles particleDensity={80} particleColor="#EF4444" className="opacity-30" />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/25 bg-red-950/20 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-red-500"
        >
          <Flame className="h-3.5 w-3.5 text-red-500 animate-pulse" />
          Learn by clearing gates
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="max-w-6xl text-[clamp(2.5rem,5.5vw,5.5rem)] font-bold leading-[0.95] tracking-tight text-white"
        >
          Master code through <br />
          <SquigglyText text="quests & boss battles." className="text-red-500" />
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mt-8 max-w-xl text-base leading-relaxed text-zinc-400"
        >
          Solve challenges in Monaco, run them in Piston, gain XP, unlock skills,
          and get Socratic AI hint diagnostics when you hit roadblocks.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <a
            href="#challenge"
            className="group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-xl bg-red-600 px-7 py-3 font-semibold text-white transition-all duration-300 hover:bg-red-500 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(239,68,68,0.35)]"
          >
            Start Challenge <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#tree"
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950/50 px-7 py-3 font-semibold text-zinc-200 transition-all hover:border-zinc-700 hover:bg-zinc-900 active:scale-95"
          >
            View Tree
          </a>
        </motion.div>
      </div>

      {/* Terminal UI */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.7 }}
        className="relative z-10 w-full min-h-[420px] overflow-hidden rounded-2xl border border-red-500/20 bg-zinc-950/90 p-4 font-mono text-xs md:text-sm text-zinc-300 shadow-[0_20px_50px_rgba(239,68,68,0.08)]"
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
            <div className="h-3 w-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-[10px] text-zinc-500 font-semibold tracking-widest uppercase">coderrpg-compiler.sh</span>
          <div className="w-12" />
        </div>

        {/* Terminal logs */}
        <div className="grid gap-3.5 leading-relaxed text-[11px] md:text-xs text-zinc-400">
          <div className="flex items-center gap-2 text-zinc-500">
            <span>[16:11:33]</span> <span>INITIALIZING CODERRPG COMPILER CLIENT</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-500">$</span>
            <span>node --workspace apps/worker src/index.js</span>
          </div>
          <div className="text-red-400/90 pl-4">
            WARNING: REDIS_URL is not configured. Running offline sandbox execution mode.
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-500">$</span>
            <span>piston --version</span>
          </div>
          <div className="text-green-500 pl-4 flex items-center gap-2">
            <CheckCircle className="h-3.5 w-3.5" />
            <span>Piston executor connected: emkc.org/api/v2 (javascript/node 18.15.0)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-red-500">$</span>
            <span>cat challenger.json</span>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-900 rounded-lg p-3 text-[10px] md:text-xs text-zinc-400 space-y-1">
            <p className="text-red-400 font-semibold">{"\"challengeId\": \"sum-two\","}</p>
            <p>{"\"skillId\": \"syntax-basics\","}</p>
            <p>{"\"prompt\": \"Write a function named solve that returns the sum of two numbers.\","}</p>
            <p>{"\"tests\": \"[ 2 + 3 = 5, -4 + 10 = 6 ]\""}</p>
          </div>
          <div className="flex items-center gap-2 animate-pulse text-red-500">
            <span>●</span>
            <span className="text-zinc-300">Ready for compiler execution...</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
