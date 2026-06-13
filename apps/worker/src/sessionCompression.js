import { summarizeSession } from "./gemini.js";

export async function compressSession({ supabase, userId, events }) {
  try {
    const summary = await summarizeSession({ userId, events });
    await supabase.from("user_session_memory").insert({
      user_id: userId,
      kind: "session_summary",
      content: {
        summary,
        generatedAt: new Date().toISOString()
      }
    });
    return summary;
  } catch (err) {
    console.error("Error in compressSession helper:", err);
    throw err;
  }
}
