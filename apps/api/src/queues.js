import { Queue } from "bullmq";
import IORedis from "ioredis";
import { env, requireEnv } from "./env.js";

let connection;
let diagnosisQueue;

export function getRedisConnection() {
  try {
    if (!connection) {
      connection = new IORedis(requireEnv("REDIS_URL", env.REDIS_URL), {
        maxRetriesPerRequest: null
      });
    }
    return connection;
  } catch (err) {
    console.error("Redis connection failed to initialize:", err);
    throw err;
  }
}

export function getDiagnosisQueue() {
  try {
    if (!diagnosisQueue) {
      diagnosisQueue = new Queue("diagnosis", {
        connection: getRedisConnection()
      });
    }
    return diagnosisQueue;
  } catch (err) {
    console.error("Failed to initialize diagnosis queue:", err);
    throw err;
  }
}
