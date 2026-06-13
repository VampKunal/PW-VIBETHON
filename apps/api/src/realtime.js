let io;

export function setSocketServer(server) {
  try {
    io = server;
  } catch (err) {
    console.error("Error setting socket server:", err);
  }
}

export function emitToUser(userId, type, payload) {
  try {
    if (!io) return;
    io.to(`user:${userId}`).emit(type, payload);
  } catch (err) {
    console.error(`Error emitting event ${type} to user:${userId}:`, err);
  }
}

export function attachSocketAuth(server) {
  try {
    server.on("connection", async (socket) => {
      try {
        const userId = socket.handshake.auth?.userId || socket.handshake.auth?.tokenUserId;
        if (userId) socket.join(`user:${userId}`);

        socket.on("worker:diagnosis", (payload, ack) => {
          try {
            if (!payload?.userId) {
              if (typeof ack === "function") ack();
              return;
            }
            emitToUser(payload.userId, "diagnosis:ready", payload.diagnosis);
            if (typeof ack === "function") ack();
          } catch (err) {
            console.error("Error processing worker:diagnosis event:", err);
            if (typeof ack === "function") ack();
          }
        });
      } catch (err) {
        console.error("Error in socket connection callback:", err);
      }
    });
  } catch (err) {
    console.error("Error attaching socket auth listener:", err);
  }
}
