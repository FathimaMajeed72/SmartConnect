import { CreateNotificationRequest } from "../dtos/create-notification.request";
import { NotificationResponse } from "../dtos/notification.response";

export interface ICreateNotificationUseCase {
  execute(request: CreateNotificationRequest): Promise<NotificationResponse>;
}