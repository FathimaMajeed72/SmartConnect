import { IMarkNotificationAsReadUseCase } from "../use-case-interfaces/mark-notification-as-read.use-case.interface";

import { INotificationRepository } from "../../domain/repositories/notification.repository";

import { NotificationResponse } from "../dtos/notification.response";
import { NotificationDtoMapper } from "../mappers/notification-dto.mapper";

import { NotificationNotFoundError } from "../errors/notification-not-found.error";

export class MarkNotificationAsReadUseCase
  implements IMarkNotificationAsReadUseCase
{
  constructor(
    private readonly _notificationRepository: INotificationRepository,
  ) {}

  async execute(
    notificationId: string,
    userId: string,
  ): Promise<NotificationResponse> {

    const notification = await this._notificationRepository.markAsRead(
      notificationId,
      userId,
    );

    if (!notification) {
      throw new NotificationNotFoundError();
    }

    return NotificationDtoMapper.toResponse(notification);
  }
}