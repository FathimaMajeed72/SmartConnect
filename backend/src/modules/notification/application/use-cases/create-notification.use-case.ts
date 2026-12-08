import { CreateNotificationRequest } from "../dtos/create-notification.request";
import { NotificationResponse } from "../dtos/notification.response";

import { ICreateNotificationUseCase } from "../use-case-interfaces/create-notification.use-case.interface";

import { INotificationRepository } from "../../domain/repositories/notification.repository";
import { NotificationEntity } from "../../domain/entities/notification.entity";

import { NotificationDtoMapper } from "../mappers/notification-dto.mapper";

export class CreateNotificationUseCase implements ICreateNotificationUseCase {
  constructor(
    private readonly _notificationRepository: INotificationRepository,
  ) {}

  async execute(
    request: CreateNotificationRequest,
  ): Promise<NotificationResponse> {

    const notificationEntity: NotificationEntity = {
      id: "",
      userId: request.userId,
      title: request.title.trim(),
      message: request.message.trim(),
      type: request.type,
      referenceId: request.referenceId,
      referenceType: request.referenceType,
      studentId: request.studentId,
      isRead: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const createdNotification =
      await this._notificationRepository.create(notificationEntity);

    return NotificationDtoMapper.toResponse(createdNotification);
  }
} 