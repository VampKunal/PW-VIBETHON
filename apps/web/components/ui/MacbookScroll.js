"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function MacbookScroll({ src, title, showGradient = true }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Scale down and rotate screen based on scroll position
  const rotateX = useTransform(scrollYProgress, [0, 0.4], [65, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.85, 1]);
  const translateZ = useTransform(scrollYProgress, [0, 0.4], [-300, 0]);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center py-20 overflow-hidden bg-transparent"
    >
      <div className="text-center mb-8 max-w-xl px-4 z-10">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
          {title || "Symphony of Keyboards"}
        </h2>
        <p className="text-steel text-sm">
          A premium IDE console environment sandbox integrated directly inside your study flow.
        </p>
      </div>

      <div className="relative w-full max-w-[800px] aspect-[16/10] px-4" style={{ perspective: "1500px" }}>
        {/* Laptop Screen Area */}
        <motion.div
          style={{
            rotateX,
            scale,
            z: translateZ,
            transformStyle: "preserve-3d"
          }}
          className="relative w-full h-full bg-zinc-900 rounded-2xl border-4 border-zinc-800 shadow-2xl shadow-red-950/20 overflow-hidden origin-bottom"
        >
          {src ? (
            <img src={src} alt="Laptop Screen" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-zinc-950 p-6 font-mono text-[10px] md:text-xs text-red-400 overflow-hidden">
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2 mb-4">
                <span className="text-zinc-500">quest-warden.js</span>
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              </div>
              <p className="text-zinc-500">{"// Simulating compiler engine diagnostics"}</p>
              <p className="text-red-500 mt-2">$ npm run test:core</p>
              <p className="text-zinc-400 mt-1">✔ Compiling core AST structures</p>
              <p className="text-zinc-400">✔ Connecting to Redis BullMQ diagnosis queue</p>
              <p className="text-zinc-400">✔ Authenticated with Supabase Auth context</p>
              <p className="text-zinc-400">✔ Initialized Gemini 3.5 Flash socratic models</p>
              <p className="text-red-600 font-bold mt-4">ERROR: assertion failed: solver.js:L42</p>
              <p className="text-zinc-500">{"-> Expected: 42, Received: NaN"}</p>
              <p className="text-zinc-500">{"-> AI Diagnosis queued automatically"}</p>
            </div>
          )}

          {showGradient && (
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
          )}
        </motion.div>

        {/* Laptop Base (Keyboard Deck) */}
        <div className="relative w-[104%] left-[-2%] h-4 bg-zinc-800 rounded-b-xl border-t border-zinc-700 shadow-lg origin-top z-20">
          {/* Trackpad */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-2.5 bg-zinc-700 rounded-b" />
        </div>
      </div>
    </div>
  );
}
