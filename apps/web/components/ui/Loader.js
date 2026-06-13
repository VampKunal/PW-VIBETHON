"use client";

import React from "react";
import { motion } from "framer-motion";

export function Loader({ loading, text = "Loading the virtual matrix..." }) {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas/95 backdrop-blur-md">
      <div className="relative flex items-center justify-center">
        {/* Outer rotating neon red dashes */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
          className="h-20 w-20 rounded-full border-2 border-dashed border-red-600/60"
        />
        {/* Middle pulse ring */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute h-14 w-14 rounded-full border border-red-500/20 bg-red-950/20"
        />
        {/* Core glowing dot */}
        <div className="absolute h-4 w-4 rounded-full bg-red-600 shadow-[0_0_15px_#ef4444]" />
      </div>
      <p className="mt-8 font-mono text-sm tracking-widest text-red-500 uppercase animate-pulse">
        {text}
      </p>
    </div>
  );
}
