import { env } from "./env.js";

/**
 * Piston language runtime versions pinned to stable Node.js.
 * Piston identifies runtimes by (language, version) pair.
 * Extend this map if you add more languages later.
 */
const PISTON_RUNTIME = {
  javascript: { language: "javascript", version: "18.15.0" },
  python: { language: "python", version: "3.10.0" },
  java: { language: "java", version: "15.0.2" },
  cpp: { language: "c++", version: "10.2.0" }
};

/**
 * Map a language key string to a Piston runtime descriptor.
 * Falls back to javascript if the key is unknown.
 */
function resolveRuntime(languageKey) {
  const key = (languageKey || "javascript").toLowerCase();
  return PISTON_RUNTIME[key] || PISTON_RUNTIME["javascript"];
}

/**
 * Normalised result shape — same fields the rest of the app uses
 * (originally modelled on Judge0 responses).
 * statusId: 3 = Accepted, anything else = failure (mirrors Judge0 convention).
 */
function normalisePistonResult(pistonResponse) {
  const run = pistonResponse.run || {};
  const compile = pistonResponse.compile || {};

  const compileErr = compile.stderr || null;
  const runStdout = run.stdout || null;
  const runStderr = run.stderr || null;

  // Piston exit code 0 with no stderr = accepted
  const exitCode = run.code ?? 1;
  const accepted = exitCode === 0 && !runStderr;
  const statusId = accepted ? 3 : 6; // 3 = Accepted, 6 = Runtime Error (Judge0 compat)

  return {
    statusId,
    status: accepted ? "Accepted" : (compileErr ? "Compilation Error" : "Runtime Error"),
    stdout: runStdout,
    stderr: runStderr || compileErr,
    compileOutput: compileErr,
    time: run.time ? String(run.time) : null,
    memory: run.memory ?? null
  };
}

const WANDBOX_COMPILERS = {
  javascript: "nodejs-20.17.0",
  python: "cpython-3.14.0",
  java: "openjdk-jdk-21+35",
  cpp: "gcc-13.2.0"
};

async function submitToWandbox({ code, languageKey = "javascript", stdin = "" }) {
  try {
    const compiler = WANDBOX_COMPILERS[languageKey.toLowerCase()] || WANDBOX_COMPILERS.javascript;
    console.log(`Submitting fallback execution to Wandbox: compiler=${compiler}`);
    
    const body = {
      compiler,
      code,
      stdin
    };

    const response = await fetch("https://wandbox.org/api/compile.json", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Wandbox API error: ${response.status} ${text}`);
    }

    const result = await response.json();
    const exitCode = parseInt(result.status || "0", 10);
    const runStderr = result.program_error || "";
    const compileErr = result.compiler_error || "";
    const accepted = exitCode === 0 && !runStderr && !compileErr;

    return {
      statusId: accepted ? 3 : 6,
      status: accepted ? "Accepted" : (compileErr ? "Compilation Error" : "Runtime Error"),
      stdout: result.program_output || "",
      stderr: runStderr || compileErr,
      compileOutput: compileErr || null,
      time: null,
      memory: null
    };
  } catch (err) {
    console.error("Wandbox execution failed:", err);
    throw err;
  }
}

export async function submitToPiston({ code, languageKey = "javascript", stdin = "" }) {
  try {
    const pistonUrl = env.PISTON_URL;
    const runtime = resolveRuntime(languageKey);

    const body = {
      language: runtime.language,
      version: runtime.version,
      files: [{ name: "solution.js", content: code }],
      stdin,
      compile_timeout: 10000,
      run_timeout: 5000,
      compile_memory_limit: -1,
      run_memory_limit: -1
    };

    console.log(`Submitting to Piston: lang=${runtime.language} v=${runtime.version}`);

    const response = await fetch(`${pistonUrl}/api/v2/piston/execute`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Piston API error: ${response.status} ${text}`);
    }

    const result = await response.json();
    console.log("Piston raw result:", JSON.stringify(result));

    return normalisePistonResult(result);
  } catch (error) {
    console.warn("Piston runner failed. Attempting Wandbox fallback...", error.message);
    try {
      return await submitToWandbox({ code, languageKey, stdin });
    } catch (fallbackErr) {
      console.error("Wandbox fallback failed as well:", fallbackErr);
      throw error; // throw original Piston error
    }
  }
}
