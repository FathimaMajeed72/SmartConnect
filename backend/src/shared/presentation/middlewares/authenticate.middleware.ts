import { NextFunction, Request, RequestHandler, Response } from "express";

import { Role } from "../../../modules/auth/domain/enums/role.enum";
import { HttpStatusCode } from "../../enums/http-status-code.enum";
import { ITokenService } from "../../../modules/auth/application/interfaces/token.service.interface";

export interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    role: Role;
  };
}

export const createAuthenticateMiddleware = (tokenService: ITokenService): RequestHandler => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(HttpStatusCode.UNAUTHORIZED).json({
          success: false,
          message: "Authentication required.",
        });
        return;
      }

      const token = authHeader.split(" ")[1];

      const payload = await tokenService.verifyAccessToken(token);

      req.user = {
        userId: payload.userId,
        role: payload.role,
      };

      next();
    } catch (error) {
      next(error);
    }
  };
};
