export const starterSkills = [
  {
    id: "syntax-basics",
    title: "Syntax Basics",
    slug: "syntax-basics",
    description: "Variables, expressions, and reading errors without panic.",
    zone: "Initiate Path",
    xp: 60,
    x: 0,
    y: 120,
    state: "available"
  },
  {
    id: "branching",
    title: "Branching",
    slug: "branching",
    description: "Conditionals, edge cases, and boolean reasoning.",
    zone: "Initiate Path",
    xp: 90,
    x: 260,
    y: 60,
    state: "locked"
  },
  {
    id: "loops",
    title: "Loopcraft",
    slug: "loops",
    description: "Iteration, counters, accumulators, and loop exits.",
    zone: "Control Forge",
    xp: 110,
    x: 260,
    y: 200,
    state: "locked"
  },
  {
    id: "arrays",
    title: "Array Tactics",
    slug: "arrays",
    description: "Indexing, scanning, mapping, and filtering collections.",
    zone: "Control Forge",
    xp: 140,
    x: 540,
    y: 120,
    state: "locked"
  },
  {
    id: "boss-debugger",
    title: "Debugger Warden",
    slug: "debugger-warden",
    description: "Boss battle: combine traces, tests, and invariants.",
    zone: "Boss Gate",
    xp: 260,
    x: 840,
    y: 120,
    state: "locked"
  }
];

export const starterDependencies = [
  { from: "syntax-basics", to: "branching" },
  { from: "syntax-basics", to: "loops" },
  { from: "branching", to: "arrays" },
  { from: "loops", to: "arrays" },
  { from: "arrays", to: "boss-debugger" }
];

export const starterChallenges = [
  {
    id: "sum-two",
    skillId: "syntax-basics",
    title: "Sum Two",
    prompt: "Write a function named solve that returns the sum of two numbers.",
    languageId: 63,
    starterCode: "function solve(a, b) {\n  return 0;\n}\n",
    difficulty: "easy",
    xp: 45,
    publicTests: [
      { input: "2 3", expected: "5" },
      { input: "-4 10", expected: "6" }
    ]
  },
  {
    id: "gatekeeper",
    skillId: "branching",
    title: "Gatekeeper",
    prompt: "Return 'pass' when score is at least 70, otherwise return 'train'.",
    languageId: 63,
    starterCode: "function solve(score) {\n  return '';\n}\n",
    difficulty: "easy",
    xp: 55,
    publicTests: [
      { input: "70", expected: "pass" },
      { input: "42", expected: "train" }
    ]
  },
  {
    id: "loop-relic",
    skillId: "loops",
    title: "Loop Relic",
    prompt: "Return the sum of all numbers from 1 through n.",
    languageId: 63,
    starterCode: "function solve(n) {\n  return 0;\n}\n",
    difficulty: "medium",
    xp: 80,
    publicTests: [
      { input: "4", expected: "10" },
      { input: "10", expected: "55" }
    ]
  }
];

export const starterAchievements = [
  {
    id: "first-clear",
    title: "First Clear",
    description: "Solve your first challenge.",
    xp: 25
  },
  {
    id: "three-day-streak",
    title: "Three-Day Flame",
    description: "Keep a learning streak for three days.",
    xp: 75
  },
  {
    id: "warden-felled",
    title: "Warden Felled",
    description: "Clear the first boss battle.",
    xp: 200
  }
];
