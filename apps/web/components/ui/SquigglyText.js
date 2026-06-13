"use client";

import React from "react";

export function SquigglyText({ text, className }) {
  return (
    <span className={`relative inline-block ${className || ""}`}>
      <span className="squiggly-glow absolute inset-0 -z-10 text-red-600/40 select-none blur-[4px]">
        {text}
      </span>
      <span className="squiggly-element select-none text-mist">
        {text}
      </span>
      
      {/* SVG filter for organic squiggly distortion */}
      <svg className="hidden" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="squiggly-filter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="3"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="3"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <style jsx>{`
        .squiggly-element, .squiggly-glow {
          animation: squiggle 0.35s infinite linear;
        }
        @keyframes squiggle {
          0% { filter: url('#squiggly-filter'); }
          25% { transform: translate(0.5px, -0.5px) rotate(0.1deg); }
          50% { transform: translate(-0.5px, 0.5px) rotate(-0.1deg); }
          75% { transform: translate(0.5px, 0.5px) rotate(0.1deg); }
          100% { transform: translate(-0.5px, -0.5px) rotate(-0.1deg); }
        }
      `}</style>
    </span>
  );
}
