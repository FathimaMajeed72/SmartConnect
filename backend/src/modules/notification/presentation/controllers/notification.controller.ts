import type { Response, NextFunction } from "express";

import { AuthenticatedRequest } from "../../../../shared/presentation/middlewares/authenticate.middleware";
import { ValidatedParamsRequest } from "../../../../shared/presentation/middlewares/validate-params.middleware";
import { ValidatedQueryRequest } from "../../../../shared/presentation/middlewares/validate-query.middleware";

import { HttpStatusCode } from "../../../../shared/enums/http-status-code.enum";
import { sendSuccess } from "../../../../shared/presentation/helpers/response.helper";

import { IGetNotificationsUseCase } from "../../application/use-case-interfaces/get-notifications.use-case.interface";
import { IGetUnreadNotificationCountUseCase } from "../../application/use-case-interfaces/get-unread-notification-count.use-case.interface";
import { IMarkNotificationAsReadUseCase } from "../../application/use-case-interfaces/mark-notification-as-read.use-case.interface";
import { IMarkAllNotificationsAsReadUseCase } from "../../application/use-case-interfaces/mark-all-notifications-as-read.use-case.interface";

interface ValidatedNotificationRequest
  extends AuthenticatedRequest,
    ValidatedParamsRequest,
    ValidatedQueryRequest {}

export class NotificationController {
  constructor(
    private readonly _getNotificationsUseCase: IGetNotificationsUseCase,
    private readonly _getUnreadNotificationCountUseCase: IGetUnreadNotificationCountUseCase,
    private readonly _markNotificationAsReadUseCase: IMarkNotificationAsReadUseCase,
    private readonly _markAllNotificationsAsReadUseCase: IMarkAllNotificationsAsReadUseCase,
  ) {}

  async getNotifications(
    req: ValidatedNotificationRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const { page, limit } = req.validatedQuery as {
        page: number;
        limit: number;
      };

      const result = await this._getNotificationsUseCase.execute(
        { page, limit },
        req.user!.userId,
      );

      sendSuccess(
        res,
        HttpStatusCode.OK,
        "Notifications retrieved successfully.",
        result,
      );
    } catch (error) {
      next(error);
    }
  }

  async getUnreadCount(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const unreadCount =
        await this._getUnreadNotificationCountUseCase.execute(
          req.user!.userId,
        );

      sendSuccess(
        res,
        HttpStatusCode.OK,
        "Unread notification count retrieved successfully.",
        { unreadCount },
      );
    } catch (error) {
      next(error);
    }
  }

  async markAsRead(
    req: ValidatedNotificationRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const { id } = req.validatedParams as {
        id: string;
      };

      const result = await this._markNotificationAsReadUseCase.execute(
        id,
        req.user!.userId,
      );

      sendSuccess(
        res,
        HttpStatusCode.OK,
        "Notification marked as read successfully.",
        result,
      );
    } catch (error) {
      next(error);
    }
  }

  async markAllAsRead(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const updatedCount =
        await this._markAllNotificationsAsReadUseCase.execute(
          req.user!.userId,
        );

      sendSuccess(
        res,
        HttpStatusCode.OK,
        "Notifications marked as read successfully.",
        { updatedCount },
      );
    } catch (error) {
      next(error);
    }
  }
}