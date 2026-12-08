import { IGetUnreadNotificationCountUseCase } from "../use-case-interfaces/get-unread-notification-count.use-case.interface";

import { INotificationRepository } from "../../domain/repositories/notification.repository";

export class GetUnreadNotificationCountUseCase
  implements IGetUnreadNotificationCountUseCase
{
  constructor(
    private readonly _notificationRepository: INotificationRepository,
  ) {}

  async execute(userId: string): Promise<number> {
    return this._notificationRepository.countUnread(userId);
  }
}