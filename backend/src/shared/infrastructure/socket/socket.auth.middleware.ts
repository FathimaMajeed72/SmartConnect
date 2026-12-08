import { Socket } from "socket.io";

import { ITokenService } from "../../../modules/auth/application/interfaces/token.service.interface";

export const createSocketAuthMiddleware = (tokenService: ITokenService) => {
  return async (socket: Socket, next: (err?: Error) => void) => {
    try {
      const token = socket.handshake.auth?.token;

      if (!token || typeof token !== "string") {
        return next(new Error("Authentication required"));
      }

      const payload = await tokenService.verifyAccessToken(token);

      socket.data.user = {
        userId: payload.userId,
        role: payload.role,
      };

      next();
    } catch {
      next(new Error("Invalid or expired access token"));
    }
  };
};
