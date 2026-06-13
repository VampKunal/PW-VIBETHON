export async function loadContext({ supabase, redis, userId, skillId, challengeId }) {
  try {
    const [attempts, skillState, memory] = await Promise.all([
      supabase
        .from("submissions")
        .select("challenge_id, skill_id, status, accepted, judge_result, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(5),
      supabase
        .from("user_skill_state")
        .select("*")
        .eq("user_id", userId)
        .eq("skill_id", skillId)
        .maybeSingle(),
      redis.lrange(`memory:${userId}`, 0, 9)
    ]);

    return {
      userId,
      skillId,
      challengeId,
      recentAttempts: attempts.data || [],
      skillState: skillState.data || null,
      workingMemory: (memory || []).map((item) => {
        try {
          return JSON.parse(item);
        } catch (jsonErr) {
          console.error("Error parsing memory item from Redis:", jsonErr);
          return null;
        }
      }).filter(Boolean)
    };
  } catch (err) {
    console.error("Error in loadContext helper:", err);
    throw err;
  }
}

export async function rememberTurn(redis, userId, turn) {
  try {
    const key = `memory:${userId}`;
    await redis.lpush(key, JSON.stringify(turn));
    await redis.ltrim(key, 0, 9);
    await redis.expire(key, 60 * 60 * 12);
  } catch (err) {
    console.error("Error in rememberTurn helper:", err);
    throw err;
  }
}
