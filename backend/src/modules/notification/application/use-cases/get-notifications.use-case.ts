import { GetNotificationsRequest } from "../dtos/get-notifications.request";
import { GetNotificationsResponse } from "../dtos/get-notifications.response";

import { IGetNotificationsUseCase } from "../use-case-interfaces/get-notifications.use-case.interface";

import { INotificationRepository } from "../../domain/repositories/notification.repository";

import { NotificationDtoMapper } from "../mappers/notification-dto.mapper";

export class GetNotificationsUseCase implements IGetNotificationsUseCase {
  constructor(
    private readonly _notificationRepository: INotificationRepository,
  ) {}

  async execute(
    request: GetNotificationsRequest,
    userId: string,
  ): Promise<GetNotificationsResponse> {
    const page = Math.max(request.page, 1);
    const limit = Math.max(request.limit, 1);

    const { notifications, total } =
      await this._notificationRepository.findByUserId(
        userId,
        page,
        limit,
      );

    return {
      notifications: notifications.map((notification) =>
        NotificationDtoMapper.toResponse(notification),
      ),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}