import { Types } from "mongoose";

import { NotificationEntity } from "../../domain/entities/notification.entity";
import { INotificationDocument } from "../models/notification.model";

export class NotificationMapper {
  static toDomain(document: INotificationDocument): NotificationEntity {
    return {
      id: document._id.toString(),
      userId: document.userId.toString(),
      title: document.title,
      message: document.message,
      type: document.type,
      referenceId: document.referenceId?.toString(),
      referenceType: document.referenceType,
      studentId: document.studentId?.toString(),
      isRead: document.isRead,
      readAt: document.readAt,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
    };
  }

  static toDocument(entity: NotificationEntity): Partial<INotificationDocument> {
    return {
      userId: new Types.ObjectId(entity.userId),
      title: entity.title,
      message: entity.message,
      type: entity.type,
      referenceId: entity.referenceId ? new Types.ObjectId(entity.referenceId) : undefined,
      referenceType: entity.referenceType,
      studentId: entity.studentId ? new Types.ObjectId(entity.studentId) : undefined,
      isRead: entity.isRead,
      readAt: entity.readAt,
    };
  }
}
