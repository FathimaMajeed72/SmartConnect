import { IBaseEntity } from "../../../../shared/domain/entities/base.entity";
import { NotificationType } from "../enums/notification-type.enum";

export interface NotificationEntity extends IBaseEntity{
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  referenceId?: string;
  referenceType?: string;
  studentId?: string;
  isRead: boolean;
  readAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}