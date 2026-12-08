import { useQuery } from "@tanstack/react-query";

import { getUnreadNotificationCount } from "../services/notification.service";
import { NOTIFICATION_QUERY_KEYS } from "./useNotifications";

export const useUnreadNotificationCount = () => {
  return useQuery({
    queryKey: NOTIFICATION_QUERY_KEYS.UNREAD_COUNT(),
    queryFn: getUnreadNotificationCount,
  });
};