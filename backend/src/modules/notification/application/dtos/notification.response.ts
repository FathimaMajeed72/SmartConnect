import { NotificationType } from "../../domain/enums/notification-type.enum";

export interface NotificationResponse {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  referenceId?: string;
  referenceType?: string;
  studentId?: string;
  isRead: boolean;
  readAt?: Date;
  createdAt?: Date;
}