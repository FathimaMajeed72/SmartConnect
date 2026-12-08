import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";


import { NOTIFICATION_QUERY_KEYS } from "./useNotifications";
import { getSocket } from "@/shared/inftastructure/socket/socket.client";
import { SOCKET_EVENTS } from "@/shared/inftastructure/socket/socket.events";

export const useNotificationSocket = () => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const socket = getSocket();

    if (!socket) return;

    const handleNewNotification = () => {
      
      queryClient.invalidateQueries({
        queryKey: NOTIFICATION_QUERY_KEYS.ALL,
      });

      // Increment unread count immediately
      queryClient.setQueryData<number>(
        NOTIFICATION_QUERY_KEYS.UNREAD_COUNT(),
        (previousCount = 0) => previousCount + 1,
      );
    };

    socket.on(
      SOCKET_EVENTS.NOTIFICATION.NEW,
      handleNewNotification,
    );

    return () => {
      socket.off(
        SOCKET_EVENTS.NOTIFICATION.NEW,
        handleNewNotification,
      );
    };
  }, [queryClient]);
};