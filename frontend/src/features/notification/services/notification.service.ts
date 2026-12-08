import api from "@/core/api/axios";
import { API_ROUTES } from "@/core/constants/api-routes";

import type {
  GetNotificationsRequest,
  GetNotificationsResponse,
  GetUnreadNotificationCountResponse,
  Notification,
  MarkAllNotificationsAsReadResponse,
} from "../types/notification.types";

export const getNotifications = async (
  params: GetNotificationsRequest,
): Promise<GetNotificationsResponse> => {
  const response = await api.get(API_ROUTES.NOTIFICATION.ROOT, {
    params,
  });

  return response.data.data;
};

export const getUnreadNotificationCount =
  async (): Promise<GetUnreadNotificationCountResponse> => {
    const response = await api.get(
      API_ROUTES.NOTIFICATION.UNREAD_COUNT,
    );

    return response.data.data;
  };

export const markNotificationAsRead = async (
  notificationId: string,
): Promise<Notification> => {
  const response = await api.patch(
    API_ROUTES.NOTIFICATION.MARK_AS_READ(notificationId),
  );

  return response.data.data;
};

export const markAllNotificationsAsRead =
  async (): Promise<MarkAllNotificationsAsReadResponse> => {
    const response = await api.patch(
      API_ROUTES.NOTIFICATION.MARK_ALL_AS_READ,
    );

    return response.data.data;
  };