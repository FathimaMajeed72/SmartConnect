import { Schema, Types, model, type Document } from "mongoose";

import { NotificationType } from "../../domain/enums/notification-type.enum";

export interface INotificationDocument extends Document {
  userId: Types.ObjectId;
  title: string;
  message: string;
  type: NotificationType;
  referenceId?: Types.ObjectId;
  referenceType?: string;
  studentId?: Types.ObjectId;
  isRead: boolean;
  readAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotificationDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: Object.values(NotificationType),
      required: true,
    },

    referenceId: {
      type: Schema.Types.ObjectId,
    },

    referenceType: {
      type: String,
    },

    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

notificationSchema.index({ userId: 1, createdAt: -1 });

notificationSchema.index({ userId: 1, isRead: 1 });

export const NotificationModel = model<INotificationDocument>("Notification", notificationSchema);
