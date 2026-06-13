"use client";

import React from "react";

export function BackgroundBeams({ className }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden bg-transparent opacity-40 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] ${className || ""}`}
    >
      <svg
        className="absolute inset-0 h-full w-full stroke-zinc-800/80 [mask-image:radial-gradient(100%_100%_at_top_left,white,transparent)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
            x="-1"
            y="-1"
          >
            <path d="M.5 40V.5H40" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" strokeWidth="0" />
      </svg>
      {/* Animated laser lines */}
      <div className="absolute inset-0 flex items-center justify-around opacity-30">
        <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-red-500 to-transparent animate-pulse duration-3000 blur-[2px]" />
        <div className="h-full w-[1px] bg-gradient-to-b from-transparent via-red-500 to-transparent animate-pulse duration-4000 delay-1000 blur-[1px]" />
        <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-red-600 to-transparent animate-pulse duration-5000 delay-2000 blur-[3px]" />
      </div>
    </div>
  );
}
