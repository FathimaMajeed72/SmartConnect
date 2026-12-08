import { NotificationResponse } from "./notification.response";

export interface GetNotificationsResponse {
  notifications: NotificationResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}