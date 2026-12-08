import { IBaseRepository } from "../../../../shared/domain/repositories/base.repository";
import { NotificationEntity } from "../entities/notification.entity";

export interface INotificationRepository
  extends IBaseRepository<NotificationEntity> {

  findByUserId(
    userId: string,
    page: number,
    limit: number
  ): Promise<{
    notifications: NotificationEntity[];
    total: number;
  }>;

  countUnread(userId: string): Promise<number>;

  markAsRead(
    notificationId: string,
    userId: string
  ): Promise<NotificationEntity | null>;

  markAllAsRead(userId: string): Promise<number>;
}