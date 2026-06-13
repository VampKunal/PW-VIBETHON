import { env, requireEnv } from "./env.js";

export async function submitToJudge0({ code, languageId, stdin = "" }) {
  try {
    const apiKey = requireEnv("JUDGE0_API_KEY", env.JUDGE0_API_KEY);
    const response = await fetch(
      `${env.JUDGE0_URL}/submissions?base64_encoded=false&wait=true`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-rapidapi-key": apiKey,
          "x-rapidapi-host": env.JUDGE0_API_HOST
        },
        body: JSON.stringify({
          source_code: code,
          language_id: languageId,
          stdin
        })
      }
    );

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Judge0 failed: ${response.status} ${text}`);
    }

    const result = await response.json();
    return {
      statusId: result.status?.id ?? 0,
      status: result.status?.description ?? "Unknown",
      stdout: result.stdout ?? null,
      stderr: result.stderr ?? null,
      compileOutput: result.compile_output ?? null,
      time: result.time ?? null,
      memory: result.memory ?? null
    };
  } catch (error) {
    console.error("Error in submitToJudge0:", error);
    throw error;
  }
}
