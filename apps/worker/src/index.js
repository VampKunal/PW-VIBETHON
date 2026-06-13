import { Worker } from "bullmq";
import IORedis from "ioredis";
import { env } from "./env.js";
import { createServiceClient } from "./supabase.js";
import { runDiagnosisJob } from "./diagnosis.js";

let connection;
let supabase;
let worker;

try {
  if (!env.REDIS_URL) {
    console.warn("WARNING: REDIS_URL is not configured. Redis/BullMQ worker is disabled.");
  } else {
    connection = new IORedis(env.REDIS_URL, {
      maxRetriesPerRequest: null
    });

    supabase = createServiceClient();

    worker = new Worker(
      "diagnosis",
      async (job) => runDiagnosisJob({ job, supabase, redis: connection }),
      { connection }
    );

    worker.on("completed", (job) => {
      console.log(`diagnosis job ${job.id} completed`);
    });

    worker.on("failed", (job, error) => {
      console.error(`diagnosis job ${job?.id} failed`, error);
    });

    console.log("CoderRPG worker listening for diagnosis jobs");
  }
} catch (err) {
  console.error("Failed to initialize worker service:", err);
}
