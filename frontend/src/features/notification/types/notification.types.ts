export interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  referenceId?: string;
  referenceType?: string;
  studentId?: string
  isRead: boolean;
  readAt?: string;
  createdAt?: string;
}

export interface GetNotificationsRequest {
  page?: number;
  limit?: number;
}

export interface GetNotificationsResponse {
  notifications: Notification[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetUnreadNotificationCountResponse {
  unreadCount: number;
}

export interface MarkAllNotificationsAsReadResponse {
  updatedCount: number;
}

export const NOTIFICATION_TYPE = {
  ATTENDANCE: "ATTENDANCE",
  EXAM: "EXAM",
  MEETING: "MEETING",
  PERFORMANCE: "PERFORMANCE",
  FEEDBACK: "FEEDBACK",
  ALERT: "ALERT",
  ANNOUNCEMENT: "ANNOUNCEMENT",
  HOLIDAY: "HOLIDAY",
} as const;

export type NotificationType =
  (typeof NOTIFICATION_TYPE)[keyof typeof NOTIFICATION_TYPE];