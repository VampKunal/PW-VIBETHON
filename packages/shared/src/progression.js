export function xpForLevel(level) {
  return Math.floor(120 * Math.pow(level, 1.55));
}

export function levelFromXp(totalXp) {
  let level = 1;
  while (totalXp >= xpForLevel(level + 1)) level += 1;
  return level;
}

export function awardChallengeXp({ baseXp, streak = 0, isBoss = false }) {
  const streakBonus = Math.min(streak, 7) * 5;
  const bossBonus = isBoss ? Math.round(baseXp * 0.5) : 0;
  return baseXp + streakBonus + bossBonus;
}

export function unlockAvailableSkills(skills, dependencies, masteredSkillIds) {
  const mastered = new Set(masteredSkillIds);
  return skills.map((skill) => {
    if (skill.state === "mastered" || mastered.has(skill.id)) {
      return { ...skill, state: "mastered" };
    }

    const prereqs = dependencies
      .filter((edge) => edge.to === skill.id)
      .map((edge) => edge.from);

    if (prereqs.length === 0 || prereqs.every((id) => mastered.has(id))) {
      return {
        ...skill,
        state: skill.state === "locked" ? "available" : skill.state
      };
    }

    return { ...skill, state: "locked" };
  });
}

export function dailyQuestSeed(date = new Date()) {
  return date.toISOString().slice(0, 10);
}
