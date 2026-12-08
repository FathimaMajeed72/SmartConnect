import { IMarkAllNotificationsAsReadUseCase } from "../use-case-interfaces/mark-all-notifications-as-read.use-case.interface";

import { INotificationRepository } from "../../domain/repositories/notification.repository";

export class MarkAllNotificationsAsReadUseCase
  implements IMarkAllNotificationsAsReadUseCase
{
  constructor(
    private readonly _notificationRepository: INotificationRepository,
  ) {}

  async execute(userId: string): Promise<number> {
    return this._notificationRepository.markAllAsRead(userId);
  }
}