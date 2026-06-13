import { serve } from "@hono/node-server";
import { Server } from "socket.io";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { env } from "./env.js";
import { routes } from "./routes.js";
import { attachSocketAuth, setSocketServer } from "./realtime.js";

const app = new Hono();

app.use(
  "*",
  cors({
    origin: (origin) => origin || "*",
    allowHeaders: ["authorization", "content-type"],
    allowMethods: ["GET", "POST", "OPTIONS"]
  })
);

app.route("/v1", routes);

const server = serve({
  fetch: app.fetch,
  port: env.PORT
});

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

setSocketServer(io);
attachSocketAuth(io);

console.log(`CoderRPG API listening on :${env.PORT}`);
