import { useMutation, useQueryClient } from "@tanstack/react-query";

import { markNotificationAsRead } from "../services/notification.service";
import { NOTIFICATION_QUERY_KEYS } from "./useNotifications";

export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId: string) =>
      markNotificationAsRead(notificationId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: NOTIFICATION_QUERY_KEYS.ALL,
      });
    },
  });
};