"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function ContainerScroll({ children, titleComponent }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.95, 1]);
  const translateY = useTransform(scrollYProgress, [0, 0.5], [100, 0]);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center p-2 md:p-20 overflow-hidden bg-transparent"
    >
      <div className="w-full relative" style={{ perspective: "1000px" }}>
        <div className="text-center w-full mb-12">
          {titleComponent}
        </div>
        <motion.div
          style={{
            rotateX,
            scale,
            y: translateY
          }}
          className="mx-auto max-w-5xl h-[30rem] md:h-[40rem] w-full border-4 border-zinc-800/80 bg-zinc-950/80 p-2 md:p-6 rounded-[30px] shadow-2xl shadow-red-950/10"
        >
          <div className="h-full w-full overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
