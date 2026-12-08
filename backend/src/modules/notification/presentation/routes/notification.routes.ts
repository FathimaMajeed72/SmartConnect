import { Router } from "express";

import { notificationController } from "../../composition/notification.container";

import { authenticate } from "../../../../shared/presentation/middlewares/middleware.container";

import { validateQuery } from "../../../../shared/presentation/middlewares/validate-query.middleware";
import { validateParams } from "../../../../shared/presentation/middlewares/validate-params.middleware";

import {
  getNotificationsSchema,
  notificationIdSchema,
} from "../validators/notification.validator";

import { NOTIFICATION_ROUTES } from "./notification.routes.constants"; 

const router = Router();

router.get(
  NOTIFICATION_ROUTES.ROOT,
  authenticate,
  validateQuery(getNotificationsSchema),
  notificationController.getNotifications.bind(notificationController),
);

router.get(
  NOTIFICATION_ROUTES.UNREAD_COUNT,
  authenticate,
  notificationController.getUnreadCount.bind(notificationController),
);

router.patch(
  NOTIFICATION_ROUTES.MARK_AS_READ,
  authenticate,
  validateParams(notificationIdSchema),
  notificationController.markAsRead.bind(notificationController),
);

router.patch(
  NOTIFICATION_ROUTES.MARK_ALL_AS_READ,
  authenticate,
  notificationController.markAllAsRead.bind(notificationController),
);

export default router;