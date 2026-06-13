"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function HeroParallax({ products }) {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const x2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const x3 = useTransform(scrollYProgress, [0, 1], [0, 400]);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col self-auto py-20 overflow-hidden bg-transparent z-10"
    >
      <div className="relative flex flex-col gap-16 px-4 md:px-8 max-w-7xl mx-auto mb-20">
        <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tight">
          Modern UI <br /> For CoderRPG
        </h2>
        <p className="max-w-2xl text-steel text-lg">
          Embark on questlines, challenge bosses, get immediate compiler analysis, and consult Socratic masteries. All inside a high-fidelity visual workspace.
        </p>
      </div>

      <div className="flex flex-col gap-10">
        {/* Row 1 */}
        <motion.div className="flex flex-row-reverse gap-5 whitespace-nowrap">
          {firstRow.map((product, index) => (
            <ProductCard
              product={product}
              translate={x1}
              key={index}
            />
          ))}
        </motion.div>

        {/* Row 2 */}
        <motion.div className="flex flex-row gap-5 whitespace-nowrap">
          {secondRow.map((product, index) => (
            <ProductCard
              product={product}
              translate={x2}
              key={index}
            />
          ))}
        </motion.div>

        {/* Row 3 */}
        <motion.div className="flex flex-row-reverse gap-5 whitespace-nowrap">
          {thirdRow.map((product, index) => (
            <ProductCard
              product={product}
              translate={x3}
              key={index}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function ProductCard({ product, translate }) {
  return (
    <motion.div
      style={{
        x: translate
      }}
      whileHover={{
        y: -10
      }}
      className="group/product h-48 w-80 relative flex-shrink-0 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800"
    >
      <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover/product:scale-105 transition-transform duration-300" style={{ backgroundImage: `url(${product.thumbnail})` }} />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
      <div className="absolute bottom-4 left-4 z-20">
        <h4 className="text-sm font-semibold text-white tracking-wide">{product.title}</h4>
        <span className="text-xs text-red-500 font-mono">{product.category}</span>
      </div>
    </motion.div>
  );
}
