import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "@/app/store/store";
import {
  connectSocket,
  disconnectSocket,
} from "@/shared/inftastructure/socket/socket.client";

import { useNotificationSocket } from "@/features/notification/hooks/useNotificationSocket";
import { refreshSession } from "@/features/auth/services/auth.service";
import { logout, setCredentials } from "@/features/auth/slices/authSlice";

interface SocketInitializerProps {
  children: React.ReactNode;
}

const SocketInitializer = ({ children }: SocketInitializerProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const accessToken = useSelector((state: RootState) => state.auth.accessToken);

  useEffect(() => {
    if (!accessToken) {
      disconnectSocket();
      return;
    }

    const socket = connectSocket(accessToken);

    const handleConnectError = async (error: Error) => {
      if (error.message !== "Invalid or expired access token") {
        return;
      }

      try {
        const data = await refreshSession();

        dispatch(setCredentials(data));
      } catch (error) {
        console.error("SOCKET AUTHENTICATION FAILED:", error);
        dispatch(logout());
      }
    };

    socket.on("connect_error", handleConnectError);

    return () => {
      socket.off("connect_error", handleConnectError);
      disconnectSocket();
    };
  }, [accessToken, dispatch]);

  return (
    <>
      <NotificationSocketListener />
      {children}
    </>
  );
};

const NotificationSocketListener = () => {
  useNotificationSocket();
  return null;
};

export default SocketInitializer;
