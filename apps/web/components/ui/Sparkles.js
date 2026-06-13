"use client";

import React, { useRef, useEffect } from "react";

export function Sparkles({
  id,
  background = "transparent",
  minSize = 0.6,
  maxSize = 1.8,
  particleDensity = 120,
  className,
  particleColor = "#EF4444",
  speed = 0.5
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let particles = [];

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
      initParticles();
    };

    const initParticles = () => {
      const w = canvas.width;
      const h = canvas.height;
      const count = Math.floor((w * h) / (1000000 / particleDensity));
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: Math.random() * (maxSize - minSize) + minSize,
          speedY: -(Math.random() * speed + 0.1),
          alpha: Math.random(),
          fadeSpeed: Math.random() * 0.02 + 0.005
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = p.alpha;
        ctx.fill();

        p.y += p.speedY;
        p.alpha += p.fadeSpeed;
        if (p.alpha <= 0 || p.alpha >= 1) {
          p.fadeSpeed = -p.fadeSpeed;
        }

        // Loop screen
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [background, minSize, maxSize, particleDensity, particleColor, speed]);

  return (
    <canvas
      ref={canvasRef}
      id={id}
      className={`pointer-events-none absolute inset-0 -z-5 h-full w-full ${className || ""}`}
    />
  );
}
