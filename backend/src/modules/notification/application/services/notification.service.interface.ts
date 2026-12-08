import { CreateNotificationRequest } from "../dtos/create-notification.request";

export interface INotificationService {
  createNotification(request: CreateNotificationRequest): Promise<void>;
}