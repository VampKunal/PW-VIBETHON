import { GoogleGenAI } from "@google/genai";
import { diagnosisOutputSchema } from "@coderrpg/shared";
import { env, requireEnv } from "./env.js";

let client;

function getClient() {
  if (!client) {
    client = new GoogleGenAI({
      apiKey: requireEnv("GEMINI_API_KEY", env.GEMINI_API_KEY)
    });
  }
  return client;
}

export async function generateDiagnosis(context) {
  try {
    const ai = getClient();
    const prompt = [
      "You are CoderRPG diagnosis agent.",
      "Teach Socratically. Never give direct answer first.",
      "Max explanation 120 words. Use previous mistakes.",
      "Return strict JSON only with rootCause, confidence, explanation, suggestedSkills, nextAction.",
      `Context: ${JSON.stringify(context)}`
    ].join("\n");

    const response = await ai.models.generateContent({
      model: env.GEMINI_DIAGNOSIS_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.35
      }
    });

    const text = response.text || "{}";
    return diagnosisOutputSchema.parse(JSON.parse(text));
  } catch (err) {
    console.error("Error in generateDiagnosis AI call:", err);
    throw err;
  }
}

export async function summarizeSession(context) {
  try {
    const ai = getClient();
    const response = await ai.models.generateContent({
      model: env.GEMINI_FAST_MODEL,
      contents: [
        "Summarize this coding learning session compactly.",
        "Include mistakes, corrected concepts, next quest, and confidence signals.",
        JSON.stringify(context)
      ].join("\n"),
      config: {
        temperature: 0.25
      }
    });

    return response.text || "";
  } catch (err) {
    console.error("Error in summarizeSession AI call:", err);
    throw err;
  }
}

export async function embedSkill(text) {
  try {
    const ai = getClient();
    const result = await ai.models.embedContent({
      model: env.GEMINI_EMBEDDING_MODEL,
      contents: text
    });
    return result.embeddings?.[0]?.values || [];
  } catch (err) {
    console.error("Error in embedSkill AI call:", err);
    throw err;
  }
}
