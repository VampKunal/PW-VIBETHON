const hits = new Map();

export function checkAiRateLimit(userId, limitPerMinute) {
  const now = Date.now();
  const windowStart = now - 60_000;
  const userHits = (hits.get(userId) || []).filter((time) => time > windowStart);
  if (userHits.length >= limitPerMinute) {
    hits.set(userId, userHits);
    return false;
  }
  userHits.push(now);
  hits.set(userId, userHits);
  return true;
}
