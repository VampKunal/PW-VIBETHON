"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const chapters = [
  {
    title: "Diagnosis becomes a quest",
    body: "Repeated failures queue a worker job. Gemini reads recent attempts, skill state, and memory, then returns one compact next action."
  },
  {
    title: "Mastery updates quietly",
    body: "BKT estimates concept understanding. SM-2 schedules review. XP celebrates effort without pretending every pass means mastery."
  },
  {
    title: "Boss gates test transfer",
    body: "Boss battles combine multiple skills and unlock only when dependencies show readiness."
  }
];

export function MotionChapters() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".stack-card").forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 120, opacity: 0.25, scale: 0.9 },
          {
            y: index * -18,
            opacity: 1,
            scale: 1,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 35%",
              scrub: true
            }
          }
        );
      });

      gsap.to(".parallax-band", {
        yPercent: -18,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden border-t border-zinc-900 py-32 md:py-48">
      <div className="parallax-band absolute inset-x-0 top-20 h-80 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.08),transparent_36rem)]" />
      <div className="relative mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-12 px-4 md:grid-cols-[.75fr_1.25fr] md:px-8">
        <div className="md:sticky md:top-28 md:h-fit">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-red-500 font-bold">Progress Engine</p>
          <h2 className="mt-4 max-w-xl text-[clamp(2.5rem,5vw,5rem)] font-bold leading-none tracking-tight text-white">
            Every miss becomes map data.
          </h2>
        </div>
        <div className="grid gap-6">
          {chapters.map((chapter) => (
            <article
              key={chapter.title}
              className="stack-card min-h-64 rounded-2xl border border-zinc-850 bg-zinc-950/95 p-8 shadow-2xl shadow-red-950/5"
            >
              <h3 className="text-2xl font-bold text-zinc-100">{chapter.title}</h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400">{chapter.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
