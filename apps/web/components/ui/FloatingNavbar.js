"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swords, Shield } from "lucide-react";

export function FloatingNavbar({ navItems }) {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0
        }}
        transition={{
          duration: 0.2
        }}
        className="fixed inset-x-0 top-6 z-50 mx-auto flex max-w-fit items-center justify-between gap-8 rounded-full border border-white/10 bg-zinc-950/30 px-6 py-2.5 shadow-[0_8px_32px_0_rgba(0,0,0,0.5),inset_0_1px_1px_0_rgba(255,255,255,0.05)] backdrop-blur-xl transition-all duration-300 hover:border-red-500/20"
      >
        <a href="#" className="flex items-center gap-2 text-mist hover:text-red-500 transition-colors">
          <Swords className="h-4 w-4 text-red-500" />
          <span className="font-mono text-xs uppercase tracking-[0.24em] font-semibold">CoderRPG</span>
        </a>

        <div className="flex items-center gap-6 text-sm text-steel">
          {navItems.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="hover:text-red-500 transition-colors font-medium text-xs tracking-wider uppercase"
            >
              {item.name}
            </a>
          ))}
        </div>

        <a
          href="#challenge"
          className="flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-red-900/30 hover:bg-red-500 transition-all hover:scale-105 active:scale-95"
        >
          <Shield className="h-3.5 w-3.5" />
          Enter Guild
        </a>
      </motion.div>
    </AnimatePresence>
  );
}
