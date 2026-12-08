import { NotificationType } from "../../domain/enums/notification-type.enum";

export interface CreateNotificationRequest {
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  referenceId?: string;
  referenceType?: string;
  studentId?: string;
}