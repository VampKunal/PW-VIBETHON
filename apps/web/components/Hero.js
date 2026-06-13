"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="mx-auto grid min-h-[82dvh] w-full max-w-[1500px] grid-cols-1 items-center gap-10 px-4 py-20 md:grid-cols-[1.05fr_.95fr] md:px-8 md:py-28">
      <div>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 font-mono text-sm uppercase tracking-[0.28em] text-amber"
        >
          Learn by clearing gates
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="max-w-6xl text-[clamp(3rem,6vw,6.4rem)] font-semibold leading-[0.95] tracking-tight text-mist"
        >
          Master code through quests, feedback, and boss battles.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="mt-7 max-w-2xl text-lg leading-8 text-steel"
        >
          Solve challenges in Monaco, run them in Judge0, gain XP, unlock skills,
          and get Socratic AI help when mistakes repeat.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="mt-9 flex flex-wrap gap-3"
        >
          <a
            href="#challenge"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-amber px-6 py-3 font-semibold text-canvas active:translate-y-px"
          >
            Start challenge <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#tree"
            className="inline-flex min-h-11 items-center rounded-full border border-alloy px-6 py-3 font-semibold text-mist active:translate-y-px"
          >
            View tree
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.12, duration: 0.7 }}
        className="relative min-h-[460px] overflow-hidden rounded-lg border border-alloy bg-graphite"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50 grayscale contrast-125"
          style={{
            backgroundImage: "url(https://picsum.photos/seed/coder-rpg-terminal/1200/900)"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-canvas via-canvas/65 to-transparent" />
        <div className="relative grid h-full min-h-[460px] content-end p-6">
          <div className="grid gap-3 font-mono text-sm">
            {["syntax-basics cleared", "branching gate unlocked", "diagnosis queued"].map((line) => (
              <div key={line} className="rounded border border-alloy/70 bg-canvas/70 px-4 py-3 text-steel">
                <span className="text-amber">$</span> {line}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
