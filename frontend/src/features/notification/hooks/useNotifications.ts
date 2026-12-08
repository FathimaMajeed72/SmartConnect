import { useQuery } from "@tanstack/react-query";

import { getNotifications } from "../services/notification.service";
import type { GetNotificationsRequest } from "../types/notification.types";

export const NOTIFICATION_QUERY_KEYS = {
  ALL: ["notifications"] as const,
  LIST: (params: GetNotificationsRequest) =>
    [...NOTIFICATION_QUERY_KEYS.ALL, "list", params] as const,
  UNREAD_COUNT: () =>
    [...NOTIFICATION_QUERY_KEYS.ALL, "unread-count"] as const,
};

export const useNotifications = (
  params: GetNotificationsRequest = { page: 1, limit: 10 },
) => {
  return useQuery({
    queryKey: NOTIFICATION_QUERY_KEYS.LIST(params),
    queryFn: () => getNotifications(params),
  });
};