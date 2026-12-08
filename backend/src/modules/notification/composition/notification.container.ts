import { NotificationController } from "../presentation/controllers/notification.controller";

import { NotificationRepositoryImpl } from "../infrastructure/repositories/notification.repository.impl";

import { CreateNotificationUseCase } from "../application/use-cases/create-notification.use-case";
import { GetNotificationsUseCase } from "../application/use-cases/get-notifications.use-case";
import { GetUnreadNotificationCountUseCase } from "../application/use-cases/get-unread-notification-count.use-case";
import { MarkNotificationAsReadUseCase } from "../application/use-cases/mark-notification-as-read.use-case";
import { MarkAllNotificationsAsReadUseCase } from "../application/use-cases/mark-all-notifications-as-read.use-case";
import { NotificationService } from "../application/services/notification.service";
import { SocketNotificationGateway } from "../../../shared/infrastructure/socket/socket-notification.gateway";

const notificationRepository = new NotificationRepositoryImpl();

const createNotificationUseCase = new CreateNotificationUseCase(notificationRepository);

const notificationGateway = new SocketNotificationGateway();

const notificationService = new NotificationService(createNotificationUseCase, notificationGateway);

const getNotificationsUseCase = new GetNotificationsUseCase(notificationRepository);

const getUnreadNotificationCountUseCase = new GetUnreadNotificationCountUseCase(
  notificationRepository,
);

const markNotificationAsReadUseCase = new MarkNotificationAsReadUseCase(notificationRepository);

const markAllNotificationsAsReadUseCase = new MarkAllNotificationsAsReadUseCase(
  notificationRepository,
);

export const notificationController = new NotificationController(
  getNotificationsUseCase,
  getUnreadNotificationCountUseCase,
  markNotificationAsReadUseCase,
  markAllNotificationsAsReadUseCase,
);

export { notificationService };
