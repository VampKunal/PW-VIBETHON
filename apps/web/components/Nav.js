"use client";

import { motion } from "framer-motion";
import { Shield, Swords } from "lucide-react";

export function Nav() {
  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 mx-auto flex w-full max-w-[1500px] items-center justify-between px-4 py-4 backdrop-blur md:px-8"
    >
      <div className="flex items-center gap-3 rounded-full border border-alloy/70 bg-canvas/70 px-4 py-2">
        <Swords className="h-4 w-4 text-amber" />
        <span className="font-mono text-sm uppercase tracking-[0.24em] text-mist">CoderRPG</span>
      </div>
      <div className="hidden items-center gap-6 rounded-full border border-alloy/70 bg-canvas/60 px-5 py-2 text-sm text-steel md:flex">
        <a href="#tree">Skill Tree</a>
        <a href="#challenge">Challenge</a>
        <a href="#mentor">Mentor</a>
      </div>
      <button className="flex min-h-11 items-center gap-2 rounded-full bg-amber px-5 py-2 text-sm font-semibold text-canvas active:translate-y-px">
        <Shield className="h-4 w-4" />
        Enter Guild
      </button>
    </motion.nav>
  );
}
