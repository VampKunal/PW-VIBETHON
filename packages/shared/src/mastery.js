export function updateBkt({
  prior = 0.25,
  correct,
  learn = 0.18,
  guess = 0.2,
  slip = 0.1
}) {
  const numerator = correct
    ? prior * (1 - slip)
    : prior * slip;
  const denominator = correct
    ? numerator + (1 - prior) * guess
    : numerator + (1 - prior) * (1 - guess);
  const posterior = denominator === 0 ? prior : numerator / denominator;
  return posterior + (1 - posterior) * learn;
}

export function updateSm2({
  quality,
  interval = 0,
  repetitions = 0,
  easeFactor = 2.5,
  now = new Date()
}) {
  const q = Math.max(0, Math.min(5, quality));
  let nextRepetitions = repetitions;
  let nextInterval = interval;
  let nextEase = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  nextEase = Math.max(1.3, nextEase);

  if (q < 3) {
    nextRepetitions = 0;
    nextInterval = 1;
  } else {
    nextRepetitions += 1;
    if (nextRepetitions === 1) nextInterval = 1;
    else if (nextRepetitions === 2) nextInterval = 6;
    else nextInterval = Math.round(interval * nextEase);
  }

  const due = new Date(now);
  due.setDate(due.getDate() + nextInterval);

  return {
    interval: nextInterval,
    repetitions: nextRepetitions,
    easeFactor: nextEase,
    dueAt: due.toISOString()
  };
}

export function masteryStateFromProbability(probability) {
  if (probability >= 0.86) return "mastered";
  if (probability >= 0.45) return "in_progress";
  return "available";
}
