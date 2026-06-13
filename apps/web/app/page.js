"use client";

import { useEffect, useMemo, useState } from "react";
import { starterChallenges, starterDependencies, starterSkills } from "@coderrpg/shared";
import { AuthPanel } from "../components/AuthPanel";
import { ChallengePanel } from "../components/ChallengePanel";
import { Hero } from "../components/Hero";
import { MentorPanel } from "../components/MentorPanel";
import { MotionChapters } from "../components/MotionChapters";
import { Nav } from "../components/Nav";
import { ProgressPanel } from "../components/ProgressPanel";
import { SkillTree } from "../components/SkillTree";
import { initPostHog } from "../lib/posthog";

export default function HomePage() {
  const [selectedSkillId, setSelectedSkillId] = useState("syntax-basics");
  const [xp, setXp] = useState(180);
  const [latestDiagnosis, setLatestDiagnosis] = useState(null);

  useEffect(() => {
    initPostHog();
  }, []);

  const selectedChallenge = useMemo(() => {
    return (
      starterChallenges.find((challenge) => challenge.skillId === selectedSkillId) ||
      starterChallenges[0]
    );
  }, [selectedSkillId]);

  return (
    <main className="grain min-h-screen w-full max-w-full overflow-x-hidden">
      <Nav />
      <Hero />

      <section className="mx-auto grid w-full max-w-[1500px] grid-cols-1 gap-4 px-4 pb-24 md:grid-cols-[1.15fr_.85fr] md:px-8">
        <div className="min-h-[680px] overflow-hidden rounded-lg border border-alloy/70 bg-graphite/80 shadow-amber">
          <SkillTree
            skills={starterSkills}
            dependencies={starterDependencies}
            selectedSkillId={selectedSkillId}
            onSelectSkill={setSelectedSkillId}
          />
        </div>

        <div className="grid gap-4">
          <AuthPanel />
          <ProgressPanel xp={xp} diagnosis={latestDiagnosis} />
          <MentorPanel selectedChallenge={selectedChallenge} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1500px] px-4 pb-32 md:px-8">
        <ChallengePanel
          challenge={selectedChallenge}
          onAccepted={(earned) => setXp((value) => value + earned)}
          onDiagnosis={setLatestDiagnosis}
        />
      </section>

      <MotionChapters />
    </main>
  );
}
