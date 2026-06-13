"use client";

import { useEffect, useMemo, useState } from "react";
import {
  starterChallenges,
  starterDependencies,
  starterSkills,
  starterAchievements
} from "@coderrpg/shared";
import { AuthPanel } from "../components/AuthPanel";
import { ChallengePanel } from "../components/ChallengePanel";
import { Hero } from "../components/Hero";
import { MentorPanel } from "../components/MentorPanel";
import { MotionChapters } from "../components/MotionChapters";
import { Nav } from "../components/Nav";
import { ProgressPanel } from "../components/ProgressPanel";
import { SkillTree } from "../components/SkillTree";
import { SkillCodex } from "../components/SkillCodex";
import { initPostHog } from "../lib/posthog";

// Aceternity UI Components
import { Loader } from "../components/ui/Loader";
import { HoverEffect } from "../components/ui/CardHoverEffect";
import { CardContainer } from "../components/ui/ThreeDCard";
import { MacbookScroll } from "../components/ui/MacbookScroll";
import { ContainerScroll } from "../components/ui/ContainerScroll";
import { HeroParallax } from "../components/ui/HeroParallax";

export default function HomePage() {
  const [selectedDomain, setSelectedDomain] = useState("basics");
  const [skills, setSkills] = useState(starterSkills);
  const [dependencies, setDependencies] = useState(starterDependencies);
  const [challenges, setChallenges] = useState(starterChallenges);
  const [selectedSkillId, setSelectedSkillId] = useState("syntax-basics");
  const [xp, setXp] = useState(180);
  const [latestDiagnosis, setLatestDiagnosis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initPostHog();
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Fetch catalog when selectedDomain changes
  useEffect(() => {
    async function fetchCatalog() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787";
        const res = await fetch(`${apiUrl}/v1/catalog?domain=${selectedDomain}`);
        if (res.ok) {
          const data = await res.json();
          setSkills(data.skills);
          setDependencies(data.dependencies);
          setChallenges(data.challenges);
          
          if (data.skills && data.skills.length > 0) {
            setSelectedSkillId(data.skills[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to fetch dynamic catalog:", err);
      }
    }
    fetchCatalog();
  }, [selectedDomain]);

  const selectedSkill = useMemo(() => {
    return skills.find((skill) => skill.id === selectedSkillId) || skills[0];
  }, [skills, selectedSkillId]);

  const selectedChallenge = useMemo(() => {
    return (
      challenges.find((challenge) => challenge.skillId === selectedSkillId) ||
      challenges[0] ||
      starterChallenges[0]
    );
  }, [challenges, selectedSkillId]);

  const domainsList = [
    { key: "basics", name: "Initiate Path", desc: "Core syntax, loops & arrays", icon: "⚔️" },
    { key: "dsa", name: "Data Structures", desc: "Binary trees, lists & sorting", icon: "🔮" },
    { key: "cloud", name: "DevOps & Cloud", desc: "Docker, Kubernetes & AWS", icon: "☁️" },
    { key: "frontend", name: "Frontend Quest", desc: "HTML/CSS grid, JS DOM & React", icon: "🎨" },
    { key: "backend", name: "Backend Tower", desc: "HTTP routing, DB joins & JWT", icon: "🛡️" }
  ];

  const parallaxProducts = [
    { title: "Syntax Basics", category: "Core Syntax", thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80" },
    { title: "Branching Questline", category: "Conditionals", thumbnail: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80" },
    { title: "Loopcraft Forge", category: "Iteration", thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80" },
    { title: "Array Tactics", category: "Data Structures", thumbnail: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=400&q=80" },
    { title: "Debugger Warden", category: "Boss Battles", thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80" },
    { title: "Monaco Console", category: "Coding Sandbox", thumbnail: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=400&q=80" },
    { title: "Piston Core", category: "Execution Engine", thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80" },
    { title: "Socratic Guide", category: "AI Mentor", thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" },
    { title: "SM-2 Flashcards", category: "Spaced Repetition", thumbnail: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=400&q=80" },
    { title: "BKT Mastery Model", category: "Skill Tracker", thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=80" },
    { title: "Achievements Vault", category: "Progression", thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&q=80" },
    { title: "Interactive Graph", category: "React Flow Map", thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=80" },
    { title: "SSE Streams", category: "SSE Messaging", thumbnail: "https://images.unsplash.com/photo-1516116211223-4c359a36beec?auto=format&fit=crop&w=400&q=80" },
    { title: "Socratic Chat", category: "Memory Context", thumbnail: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=400&q=80" },
    { title: "BullMQ Diagnostics", category: "Background Jobs", thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80" }
  ];

  const hoverAchievements = useMemo(() => {
    return starterAchievements.map((ach) => ({
      title: ach.title,
      description: `${ach.description} (${ach.xp} XP reward)`,
      link: "#"
    }));
  }, []);

  return (
    <main className="grain min-h-screen w-full max-w-full overflow-x-hidden bg-canvas pb-24">
      {/* Premium Loader screen */}
      <Loader loading={loading} text="Configuring Socratic Neural Compiler..." />

      <Nav />
      <Hero />

      {/* Hero Parallax Scroll Row */}
      <HeroParallax products={parallaxProducts} />

      {/* Dynamic Quest Domain Selector Section */}
      <section className="mx-auto w-full max-w-[1200px] px-4 py-10 md:px-8 text-center" id="domains">
        <h3 className="text-xl md:text-3xl font-extrabold text-white uppercase tracking-wider mb-2">
          Select Your <span className="text-red-500">Quest Domain</span>
        </h3>
        <p className="text-zinc-500 text-xs mb-8">Choose a learning path. The skill map and trials below will reload instantly.</p>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {domainsList.map((domain) => {
            const isActive = selectedDomain === domain.key;
            return (
              <button
                key={domain.key}
                onClick={() => setSelectedDomain(domain.key)}
                className={`flex flex-col items-center justify-between text-center p-4 rounded-2xl border transition-all duration-300 ${
                  isActive
                    ? "border-red-500 bg-red-950/20 text-white shadow-[0_0_20px_rgba(239,68,68,0.15)] scale-[1.03]"
                    : "border-zinc-800/80 bg-zinc-950/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                }`}
              >
                <span className="text-2xl mb-2">{domain.icon}</span>
                <span className="text-xs font-semibold uppercase tracking-wider">{domain.name}</span>
                <span className="text-[10px] text-zinc-500 mt-1 leading-tight">{domain.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Rotating 3D Skill Tree Dashboard */}
      <section className="mx-auto w-full max-w-[1400px] px-4 py-16 md:px-8" id="tree">
        <ContainerScroll
          titleComponent={
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
              Navigate The <span className="text-red-500">Skill Map</span>
            </h2>
          }
        >
          <div className="h-full w-full bg-zinc-950/90 p-4">
            <SkillTree
              skills={skills}
              dependencies={dependencies}
              selectedSkillId={selectedSkillId}
              onSelectSkill={setSelectedSkillId}
            />
          </div>
        </ContainerScroll>
      </section>

      {/* 3D Tilted Status/Control Panels */}
      <section className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 px-4 py-16 md:grid-cols-3 md:px-8">
        <CardContainer className="w-full">
          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 h-full shadow-red-950/10 shadow-lg hover:border-red-900/40 transition-colors">
            <AuthPanel />
          </div>
        </CardContainer>

        <CardContainer className="w-full">
          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 h-full shadow-red-950/10 shadow-lg hover:border-red-900/40 transition-colors">
            <ProgressPanel xp={xp} diagnosis={latestDiagnosis} />
          </div>
        </CardContainer>

        <CardContainer className="w-full">
          <div className="rounded-3xl border border-zinc-800/80 bg-zinc-950/80 p-6 h-full shadow-red-950/10 shadow-lg hover:border-red-900/40 transition-colors">
            <MentorPanel selectedChallenge={selectedChallenge} />
          </div>
        </CardContainer>
      </section>

      {/* Mockup screen tilt animation for Code Editor */}
      <MacbookScroll title="Monaco Code Sandbox" />

      {/* Challenge / Code editor panel + SkillCodex docs and quiz */}
      <section className="mx-auto grid w-full max-w-[1200px] grid-cols-1 lg:grid-cols-12 gap-8 px-4 pb-20 md:px-8" id="challenge">
        <div className="lg:col-span-5 h-full">
          <SkillCodex skill={selectedSkill} onAwardXp={(earned) => setXp((value) => value + earned)} />
        </div>
        <div className="lg:col-span-7 h-full">
          <ChallengePanel
            challenge={selectedChallenge}
            onAccepted={(earned) => setXp((value) => value + earned)}
            onDiagnosis={setLatestDiagnosis}
          />
        </div>
      </section>

      {/* Achievements card hover effect section */}
      <section className="mx-auto w-full max-w-[1200px] px-4 pb-20 md:px-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl md:text-4xl font-extrabold text-white uppercase tracking-wider">
            Guild <span className="text-red-500">Achievements</span>
          </h3>
          <p className="text-zinc-500 text-sm mt-2">Unlock feats of valor throughout your coding quests.</p>
        </div>
        <HoverEffect items={hoverAchievements} />
      </section>

      <MotionChapters />
    </main>
  );
}
