import { NotificationEntity } from "../../domain/entities/notification.entity";
import { NotificationResponse } from "../dtos/notification.response";

export class NotificationDtoMapper {
  static toResponse(entity: NotificationEntity): NotificationResponse {
    return {
      id: entity.id,
      title: entity.title,
      message: entity.message,
      type: entity.type,
      referenceId: entity.referenceId,
      referenceType: entity.referenceType,
      studentId: entity.studentId,
      isRead: entity.isRead,
      readAt: entity.readAt,
      createdAt: entity.createdAt,
    };
  }
}