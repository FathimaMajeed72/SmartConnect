import { NotificationResponse } from "../dtos/notification.response";

export interface IMarkNotificationAsReadUseCase {
  execute(
    notificationId: string,
    userId: string,
  ): Promise<NotificationResponse>;
}