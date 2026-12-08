import { JwtTokenService } from "../../../modules/auth/infrastructure/security/jwt-token.service.impl";

import { initializeSocket } from "./socket.server";

const tokenService = new JwtTokenService();

export const initializeSocketContainer = (httpServer: import("http").Server) => {
  return initializeSocket(httpServer, tokenService);
};