import { JwtTokenService } from "../../../modules/auth/infrastructure/security/jwt-token.service.impl";

import { createAuthenticateMiddleware } from "./authenticate.middleware";

const tokenService = new JwtTokenService();

export const authenticate = createAuthenticateMiddleware(tokenService);