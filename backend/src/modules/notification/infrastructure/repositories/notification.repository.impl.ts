import { HydratedDocument, Types } from "mongoose";

import { NotificationEntity } from "../../domain/entities/notification.entity";
import { INotificationRepository } from "../../domain/repositories/notification.repository";

import {
  NotificationModel,
  INotificationDocument,
} from "../models/notification.model";

import { NotificationMapper } from "../mappers/notification.mapper";

import { BaseRepositoryImpl } from "../../../../shared/infrastructure/database/base.repository.impl";

export class NotificationRepositoryImpl
  extends BaseRepositoryImpl<NotificationEntity, INotificationDocument>
  implements INotificationRepository
{
  protected readonly _model = NotificationModel;

  protected toDomain(
    document: HydratedDocument<INotificationDocument>,
  ): NotificationEntity {
    return NotificationMapper.toDomain(document);
  }

  protected toDocument(
    entity: NotificationEntity,
  ): Partial<INotificationDocument> {
    return NotificationMapper.toDocument(entity);
  }

  async findByUserId(
    userId: string,
    page: number,
    limit: number,
  ): Promise<{
    notifications: NotificationEntity[];
    total: number;
  }> {
    if (!Types.ObjectId.isValid(userId)) {
      return { notifications: [], total: 0 };
    }

    const safePage = Math.max(page, 1);
    const safeLimit = Math.max(limit, 1);
    const skip = (safePage - 1) * safeLimit;

    const filter = {
      userId: new Types.ObjectId(userId),
    };

    const [documents, total] = await Promise.all([
      this._model
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(safeLimit),

      this._model.countDocuments(filter),
    ]);

    return {
      notifications: documents.map((document) => this.toDomain(document)),
      total,
    };
  }

  async countUnread(userId: string): Promise<number> {
    if (!Types.ObjectId.isValid(userId)) {
      return 0;
    }

    return this._model.countDocuments({
      userId: new Types.ObjectId(userId),
      isRead: false,
    });
  }

  async markAsRead(
    notificationId: string,
    userId: string,
  ): Promise<NotificationEntity | null> {
    if (
      !Types.ObjectId.isValid(notificationId) ||
      !Types.ObjectId.isValid(userId)
    ) {
      return null;
    }

    const document = await this._model.findOneAndUpdate(
      {
        _id: new Types.ObjectId(notificationId),
        userId: new Types.ObjectId(userId),
        isRead: false,
      },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    return document ? this.toDomain(document) : null;
  }

  async markAllAsRead(userId: string): Promise<number> {
    if (!Types.ObjectId.isValid(userId)) {
      return 0;
    }

    const result = await this._model.updateMany(
      {
        userId: new Types.ObjectId(userId),
        isRead: false,
      },
      {
        $set: {
          isRead: true,
          readAt: new Date(),
        },
      },
    );

    return result.modifiedCount;
  }
}