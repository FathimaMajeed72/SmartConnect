import { Server } from "socket.io";
import type { Server as HttpServer } from "http";

import { env } from "../../../config/env";
import { ITokenService } from "../../../modules/auth/application/interfaces/token.service.interface";
import { createSocketAuthMiddleware } from "./socket.auth.middleware";
import { SOCKET_EVENTS } from "./socket.events";
import { getUserRoom } from "./socket.rooms";

let io: Server;

export const initializeSocket = (httpServer: HttpServer, tokenService: ITokenService,): Server => {
  io = new Server(httpServer, {
    cors: {
      origin: env.frontend.url,
      credentials: true,
      methods: ["GET", "POST"],
    },
  });

  io.use(createSocketAuthMiddleware(tokenService));

  io.on(SOCKET_EVENTS.CONNECTION, (socket) => {
    const { userId, role } = socket.data.user;

    socket.join(getUserRoom(userId));

    console.log(`Socket connected: ${userId} (${role})`);
    console.log(`Socket joined room: ${getUserRoom(userId)}`);

    socket.on(SOCKET_EVENTS.DISCONNECT, () => {
      console.log(`Socket disconnected: ${userId}`);
    });
  });

  console.log("Socket.IO initialized successfully");

  return io;
};

export const getIO = (): Server => {
  if (!io) {
    throw new Error("Socket.IO has not been initialized");
  }

  return io;
};