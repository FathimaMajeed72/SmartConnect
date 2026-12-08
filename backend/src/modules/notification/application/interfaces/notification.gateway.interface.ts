import { NotificationResponse } from "../dtos/notification.response";

export interface INotificationGateway {
  emitNotification(userId: string, notification: NotificationResponse): void;
}
